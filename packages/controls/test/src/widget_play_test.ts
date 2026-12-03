// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { expect } from 'chai';
import * as sinon from 'sinon';

import { PlayModel, PlayView } from '../../lib';
import { createTestModel, createTestView } from './utils';

describe('Play', () => {
  let clock: sinon.SinonFakeTimers;
  let model: PlayModel;

  beforeEach(() => {
    model = createTestModel(PlayModel, { interval: 100, max: 10 });
    clock = sinon.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  });

  afterEach(async () => {
    try {
      await model.close();
    } finally {
      clock.restore();
    }
  });

  it('plays once per interval when a second view starts the model', async () => {
    const first = await createTestView(model, PlayView);
    const second = await createTestView(model, PlayView);

    second.playPauseButton.click();
    clock.tick(200);

    expect(model.get('playing')).to.equal(true);
    expect(model.get('value')).to.equal(3);
    expect(first.playPauseButton.querySelector('.fa-pause')).to.not.equal(null);
    expect(second.playPauseButton.querySelector('.fa-pause')).to.not.equal(
      null
    );

    first.stopButton.click();
    clock.tick(200);
    expect(model.get('playing')).to.equal(false);
    expect(model.get('value')).to.equal(0);
  });

  it('can restart after being paused when there are no views', async () => {
    const first = await createTestView(model, PlayView);
    first.playPauseButton.click();
    clock.tick(100);
    first.remove();

    model.set_state({ playing: false });
    clock.tick(200);
    expect(model.get('value')).to.equal(2);

    const second = await createTestView(model, PlayView);
    second.playPauseButton.click();
    clock.tick(100);
    expect(model.get('value')).to.equal(4);
  });

  it('stops the animation when the model is closed', async () => {
    const view = await createTestView(model, PlayView);
    view.playPauseButton.click();
    clock.tick(100);
    expect(model.get('value')).to.equal(2);

    await model.close();
    clock.tick(200);
    expect(model.get('value')).to.equal(2);
  });
});
