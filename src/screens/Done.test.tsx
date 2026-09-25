import { describe, it, expect, beforeEach } from 'vitest';
import { Done } from './Done';
import { Home } from './Home';
import { getHistory, addChild, addPlayRecord, storeReady, resetStore, isoToday, setProStatus } from '../store/store';
import { clickOn, renderScreen } from '../test/render';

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
    expect(location.hash).toBe('#/progress');
  });

  it('lewati menyimpan tanpa respons lalu ke progress', () => {
    const host = renderScreen(<Done id="masuk-keluar" />);
    const skipBtn = [...host.querySelectorAll('button')].find((b) => b.textContent?.includes('Lewati'));
    clickOn(skipBtn!);
    expect(getHistory()).toHaveLength(1);
    expect(getHistory()[0].mood).toBeUndefined();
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
    const mulai = [...home.querySelectorAll('a')].find((a) => a.textContent?.includes('Mulai bermain'));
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
    let mulai = [...home.querySelectorAll('a')].find((a) => a.textContent?.includes('Mulai bermain'));
    expect(mulai).not.toBeUndefined();
    expect(mulai!.getAttribute('href')).not.toBe('#/activity/masuk-keluar');
    const newIdea = mulai!.getAttribute('href');

    home = renderScreen(<Home />);
    mulai = [...home.querySelectorAll('a')].find((a) => a.textContent?.includes('Mulai bermain'));
    expect(mulai!.getAttribute('href')).toBe(newIdea);
  });
});
