import { readConfig } from '../src/overlay/config';

test('defaults match the original overlay', () => {
  expect(readConfig('')).toEqual({
    channel: null, demo: false, position: 'left', fadeOutSeconds: 30, nameSize: 20, textSize: 18, emoteSize: 32, maxRows: 60,
  });
});

test('size scales name, text and emote together', () => {
  expect(readConfig('?size=150')).toMatchObject({ nameSize: 30, textSize: 27, emoteSize: 48 });
});

test('explicit sizes override size', () => {
  expect(readConfig('?size=150&textSize=10')).toMatchObject({ nameSize: 30, textSize: 10, emoteSize: 48 });
});

test('channel is lower-cased', () => {
  expect(readConfig('?channel=Bob').channel).toBe('bob');
});

test('invalid numbers fall back to defaults', () => {
  expect(readConfig('?fade=abc&size=-5').fadeOutSeconds).toBe(30);
  expect(readConfig('?size=-5').textSize).toBe(18);
});

test('fade 0 means never', () => {
  expect(readConfig('?fade=0').fadeOutSeconds).toBe(0);
});

test('demo flag', () => {
  expect(readConfig('?demo=1').demo).toBe(true);
});

test.each([
  ['', 'left'],
  ['?mirrored=1', 'right'],
  ['?mirrored=0', 'left'],
  ['?mirrored=true', 'left'],
  ['?position=left', 'left'],
  ['?position=right', 'right'],
  ['?position=Center', 'center'],
  ['?position=center&mirrored=1', 'center'],
  ['?position=left&mirrored=1', 'left'],
  ['?position=middle', 'left'],
  ['?position=middle&mirrored=1', 'right'],
])('position from %j → %s', (search, position) => {
  expect(readConfig(search).position).toBe(position);
});
