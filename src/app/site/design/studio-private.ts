import { Injectable, signal } from '@angular/core';
import { type EnquirySubmission } from '../../../../server/src/enquiry-contracts';
import { isScene, type Scene, type StudioReceipt } from './studio-scene';
const KEY = 'faunapoolen.design.connection';
type Connection = { token: string; revision: number; dirty: boolean };
function newConnection(): Connection {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return {
    token: btoa(String.fromCharCode(...bytes))
      .replaceAll('+', '-')
      .replaceAll('/', '_')
      .replace(/=+$/, ''),
    revision: 0,
    dirty: false,
  };
}
@Injectable()
export class StudioPrivate {
  private connection!: Connection;
  private queue: Promise<unknown> = Promise.resolve();
  private updateQueued = false;
  private latest?: Scene;
  readonly status = signal('');
  readonly conflict = signal(false);
  readonly retryable = signal(false);
  initialize() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Connection | null;
      if (saved && /^[A-Za-z0-9_-]{43}$/.test(saved.token) && Number.isInteger(saved.revision))
        this.connection = saved;
    } catch {
      /* A local-only design can still be edited. */
    }
    this.connection ??= newConnection();
  }
  private remember() {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.connection));
    } catch {
      this.status.set('This browser cannot remember your private link.');
    }
  }
  private serial<T>(fn: () => Promise<T>): Promise<T> {
    const next = this.queue.then(fn);
    this.queue = next.catch(() => {});
    return next;
  }
  private async api(action: string, data: object, token = this.connection.token) {
    const response = await fetch('/api/studio/' + action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) {
      if (response.status === 409 && action === 'update') this.conflict.set(true);
      throw new Error(
        response.status === 409
          ? 'The saved design or estimate changed. Reopen the saved version before continuing.'
          : response.status === 404
            ? 'This private design has expired or was deleted.'
            : response.status === 429
              ? 'Too many email requests. Please try later.'
              : 'Couldn’t connect. Your changes are still on this device.',
      );
    }
    return (await response.json()) as StudioReceipt & { scene?: Scene };
  }
  restore(local: Scene, force = false) {
    return this.serial(() => this.restoreSaved(local, force));
  }
  private async restoreSaved(local: Scene, force: boolean) {
    const incoming = new URLSearchParams(location.hash.slice(1)).get('edit');
    if (!incoming && !this.connection.revision) return undefined;
    if (incoming && !/^[A-Za-z0-9_-]{43}$/.test(incoming))
      throw Error('This edit link is incomplete.');
    const token = incoming ?? this.connection.token;
    const result = await this.api('open', {}, token);
    if (!isScene(result.scene)) throw Error('This private design is unavailable.');
    if (!force && token === this.connection.token && this.connection.dirty) {
      if (
        result.revision !== this.connection.revision &&
        JSON.stringify(result.scene) !== JSON.stringify(local)
      ) {
        this.conflict.set(true);
        this.status.set('Another device has newer changes.');
        return local;
      }
      this.changed(local);
      return local;
    }
    this.retryable.set(false);
    this.latest = result.scene;
    this.connection = { token, revision: result.revision, dirty: false };
    this.remember();
    this.conflict.set(false);
    this.status.set('Private design saved');
    if (incoming) history.replaceState(history.state, '', location.pathname + location.search);
    return result.scene;
  }
  changed(scene: Scene) {
    this.latest = scene;
    if (!this.connection?.revision) return;
    this.connection.dirty = true;
    this.remember();
    if (this.conflict()) return;
    this.status.set('Saving private design…');
    this.retryable.set(false);
    if (this.updateQueued) return;
    this.updateQueued = true;
    void this.serial(async () => {
      this.updateQueued = false;
      if (!this.latest || !this.connection.dirty || this.conflict()) return;
      const current = this.latest;
      try {
        const receipt = await this.api('update', {
          revision: this.connection.revision,
          scene: current,
        });
        this.accept(receipt, current);
      } catch (e) {
        this.retryable.set(!this.conflict());
        this.status.set((e as Error).message);
      }
    });
  }
  private accept(r: StudioReceipt, scene: Scene) {
    this.connection.revision = Math.max(this.connection.revision, r.revision);
    this.connection.dirty = !!this.latest && this.latest !== scene;
    this.remember();
    this.status.set(this.connection.dirty ? 'Saving private design…' : 'Private design saved');
  }
  send(scene: Scene, input: { email: string; requestId: string } | { enquiry: EnquirySubmission }) {
    return this.serial(async () => {
      if (this.conflict()) throw Error('Reopen the saved version before continuing.');
      this.remember();
      const r = await this.api('enquiry' in input ? 'consultation' : 'save', {
        ...input,
        scene,
        revision: this.connection.revision,
      });
      this.accept(r, scene);
      return r;
    });
  }
  erase() {
    return this.serial(async () => {
      if (this.connection.revision)
        await this.api('delete', { revision: this.connection.revision });
      localStorage.removeItem(KEY);
      this.connection = newConnection();
      this.latest = undefined;
      this.retryable.set(false);
      this.status.set('');
      this.conflict.set(false);
    });
  }
}
