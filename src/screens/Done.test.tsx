import { describe, it, expect, beforeEach } from 'vitest';
import { Done } from './Done';
import { Home } from './Home';
import { getHistory, addChild, addPlayRecord, storeReady, resetStore, isoToday, setProStatus } from '../store/store';
import { clickOn, renderScreen, typeInto } from '../test/render';

beforeEach(async () => {
  document.body.innerHTML = '';
  await storeReady;
  await resetStore();
  addChild({ name: 'Raka', bucket: '12-18' });
});

describe('Done', () => {
  it('menampilkan halaman catatan selesai bermain', () => {
    const host = renderScreen(<Done id="masuk-keluar" />);
    expect(host.textContent).toContain('Selesai bermain!');
    expect(host.textContent).toContain('Simpan catatan');
  });

  it('catatan orang tua tersimpan dan bersifat opsional', () => {
    const host = renderScreen(<Done id="masuk-keluar" />);
    const catatan = host.querySelector<HTMLTextAreaElement>('#done-note')!;
    expect(catatan).not.toBeNull();
    typeInto(catatan, 'Suka menyusun balok sendiri hari ini');
    clickOn(host.querySelector('[data-mood="tertarik"]')!);
    const saveBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Simpan catatan'));
    clickOn(saveBtn!);
    expect(getHistory()[0].note).toBe('Suka menyusun balok sendiri hari ini');
    expect(getHistory()[0].mood).toBe('tertarik');
  });

  it('catatan kosong tidak menghalangi penyimpanan', () => {
    const host = renderScreen(<Done id="masuk-keluar" />);
    clickOn(host.querySelector('[data-mood="biasa"]')!);
    const saveBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Simpan catatan'));
    clickOn(saveBtn!);
    const rec = getHistory()[0];
    expect(rec.mood).toBe('biasa');
    expect(rec.note ?? '').toBe('');
  });

  it('lewati catatan tetap menyimpan catatan yang diketik', () => {
    const host = renderScreen(<Done id="masuk-keluar" />);
    typeInto(host.querySelector<HTMLTextAreaElement>('#done-note')!, 'Masuk pelan-pelan hari ini');
    const skipBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Lewati'));
    clickOn(skipBtn!);
    expect(getHistory()[0].note).toBe('Masuk pelan-pelan hari ini');
  });

  it('id tak dikenal tidak render apa-apa', () => {
    const host = renderScreen(<Done id="tidak-ada" />);
    expect(host.textContent).toBe('');
  });

  it('simpan catatan menyimpan respons lalu ke progress', () => {
    location.hash = '#/selesai/masuk-keluar';
    const host = renderScreen(<Done id="masuk-keluar" />);
    clickOn(host.querySelector('[data-mood="tertarik"]')!);
    clickOn(host.querySelector('[data-behavior="meniru"]')!);
    const saveBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Simpan catatan'));
    clickOn(saveBtn!);
    expect(getHistory()).toHaveLength(1);
    expect(getHistory()[0].mood).toBe('tertarik');
    expect(getHistory()[0].category).toBe('bermain');
    expect(location.hash).toBe('#/progress');
  });

  it('lewati menyimpan tanpa respons lalu ke progress', () => {
    const host = renderScreen(<Done id="masuk-keluar" />);
    const skipBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Lewati'));
    clickOn(skipBtn!);
    expect(getHistory()).toHaveLength(1);
    expect(getHistory()[0].mood).toBeUndefined();
    expect(getHistory()[0].category).toBe('bermain');
    expect(location.hash).toBe('#/progress');
  });

  it('tidak mencatat ganda bila timer sudah mencatat otomatis', () => {
    sessionStorage.setItem('auto_recorded_play', `masuk-keluar|${isoToday()}`);
    const host = renderScreen(<Done id="masuk-keluar" />);
    const saveBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Simpan catatan'));
    clickOn(saveBtn!);
    expect(getHistory()).toHaveLength(0);
    expect(sessionStorage.getItem('auto_recorded_play')).toBeNull();
    expect(location.hash).toBe('#/progress');
  });

  it('memperbarui catatan permainan yang otomatis tercatat', () => {
    addPlayRecord('masuk-keluar');
    sessionStorage.setItem('auto_recorded_play', `masuk-keluar|${isoToday()}`);
    const host = renderScreen(<Done id="masuk-keluar" />);
    clickOn(host.querySelector('[data-mood="tertarik"]')!);
    clickOn(host.querySelector('[data-behavior="meniru"]')!);
    const saveBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Simpan catatan'));
    clickOn(saveBtn!);
    expect(getHistory()).toHaveLength(1);
    expect(getHistory()[0].mood).toBe('tertarik');
    expect(getHistory()[0].behaviors).toEqual(['meniru']);
  });

  it('alur penuh Pro: simpan di Done lalu Beranda menampilkan ide berbeda', () => {
    sessionStorage.removeItem('pick_next_play_idea');
    setProStatus(true);
    location.hash = '#/selesai/masuk-keluar';
    const done = renderScreen(<Done id="masuk-keluar" />);
    const saveBtn = [...done.querySelectorAll('button')].find((b) => b.textContent?.includes('Simpan catatan'));
    clickOn(saveBtn!);
    expect(getHistory()).toHaveLength(1);
    const home = renderScreen(<Home />);
    const mulai = [...home.querySelectorAll('a')].find((a) => a.textContent?.includes('Mulai'));
    expect(mulai).not.toBeUndefined();
    expect(mulai!.getAttribute('href')).not.toBe('#/activity/masuk-keluar');
  });

  it('alur penuh Free: simpan di Done lalu Beranda menampilkan ide berbeda dan persisten', () => {
    sessionStorage.removeItem('pick_next_play_idea');
    setProStatus(false);
    location.hash = '#/selesai/masuk-keluar';
    const done = renderScreen(<Done id="masuk-keluar" />);
    const saveBtn = [...done.querySelectorAll('button')].find((b) => b.textContent?.includes('Simpan catatan'));
    clickOn(saveBtn!);
    expect(getHistory()).toHaveLength(1);

    let home = renderScreen(<Home />);
    let mulai = [...home.querySelectorAll('a')].find((a) => a.textContent?.includes('Mulai'));
    expect(mulai).not.toBeUndefined();
    expect(mulai!.getAttribute('href')).not.toBe('#/activity/masuk-keluar');
    const newIdea = mulai!.getAttribute('href');

    home = renderScreen(<Home />);
    mulai = [...home.querySelectorAll('a')].find((a) => a.textContent?.includes('Mulai'));
    expect(mulai!.getAttribute('href')).toBe(newIdea);
  });

  it('menyimpan ulasan untuk bank belajar dengan kategori dan judul yang tepat', () => {
    location.hash = '#/selesai/bank-belajar-6-9-01';
    const done = renderScreen(<Done id="bank-belajar-6-9-01" />);
    expect(done.textContent).toContain('Kalian sudah belajar');
    expect(done.textContent).toContain('Selesai belajar!');
    clickOn(done.querySelector('[data-mood="sangat-tertarik"]')!);
    clickOn(done.querySelector('[data-behavior="meniru"]')!);
    const saveBtn = [...done.querySelectorAll('button')].find((b) => b.textContent?.includes('Simpan catatan'));
    clickOn(saveBtn!);

    const records = getHistory();
    expect(records).toHaveLength(1);
    expect(records[0].source).toBe('bank');
    expect(records[0].category).toBe('belajar');
    expect(records[0].title).toBe('Sapa dengan nama');
    expect(records[0].mood).toBe('sangat-tertarik');
    expect(records[0].behaviors).toEqual(['meniru']);
    expect(location.hash).toBe('#/progress');
  });

  it('menyimpan ulasan untuk bank mandiri dengan kategori dan selebrasi yang tepat', () => {
    location.hash = '#/selesai/bank-mandiri-18-24-01';
    const done = renderScreen(<Done id="bank-mandiri-18-24-01" />);
    expect(done.textContent).toContain('Bagus Sekali!');
    expect(done.textContent).toContain('Si kecil sudah melatih kemandirian');
    expect(done.textContent).toContain('Selesai melatih kemandirian!');
    clickOn(done.querySelector('[data-mood="tertarik"]')!);
    const saveBtn = [...done.querySelectorAll('button')].find((b) => b.textContent?.includes('Simpan catatan'));
    clickOn(saveBtn!);

    const records = getHistory();
    expect(records).toHaveLength(1);
    expect(records[0].source).toBe('bank');
    expect(records[0].category).toBe('mandiri');
    expect(records[0].mood).toBe('tertarik');
  });

  it('tombol tutup memungkinkan pengguna keluar langsung ke beranda', () => {
    location.hash = '#/selesai/masuk-keluar';
    const done = renderScreen(<Done id="masuk-keluar" />);
    const closeBtn = [...done.querySelectorAll('button')].find((b) => b.textContent?.includes('Tutup'));
    expect(closeBtn).not.toBeUndefined();
    expect(closeBtn?.getAttribute('aria-label')).toBe('Tutup dan kembali ke beranda');
    clickOn(closeBtn!);
    expect(location.hash).toBe('#/home');
  });
});
