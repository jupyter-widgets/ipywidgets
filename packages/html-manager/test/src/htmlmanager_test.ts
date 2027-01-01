// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { expect } from 'chai';
import { MessageLoop } from '@lumino/messaging';
import { DOMWidgetModel, DOMWidgetView } from '@jupyter-widgets/base';
import { HTMLManager } from '../../lib/';

// ResizeObserver runs after animation frame callbacks, before the next frame.
async function flushResizes() {
  await new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(resolve));
  });
  MessageLoop.flush();
}

describe('HTMLManager', () => {
  it('only notifies the view that resizes when its container grows', async () => {
    const manager = new HTMLManager();
    const model = new DOMWidgetModel(
      {},
      { widget_manager: manager, model_id: 'a' }
    );
    const host = document.createElement('div');
    document.body.appendChild(host);
    const first = new DOMWidgetView({ model });
    const second = new DOMWidgetView({ model });
    const resized: DOMWidgetView[] = [];
    try {
      host.style.width = '200px';
      second.el.style.width = '50px';
      for (const view of [first, second]) {
        await manager.display_view(view, host);
        MessageLoop.installMessageHook(view.luminoWidget, (_, msg) => {
          if (msg.type === 'resize') {
            resized.push(view);
          }
          return true;
        });
      }
      await flushResizes();
      resized.length = 0;

      host.style.width = '300px';
      await flushResizes();
      expect(resized).to.have.length(1);
      expect(resized[0]).to.equal(first);
    } finally {
      first.remove();
      second.remove();
      host.remove();
    }
  });
});
