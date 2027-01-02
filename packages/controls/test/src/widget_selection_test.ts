// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { expect } from 'chai';

import { createTestModel, createTestView } from './utils';

import {
  DropdownModel,
  DropdownView,
  SelectModel,
  SelectView,
  SelectMultipleModel,
  SelectMultipleView,
  ToggleButtonsModel,
  ToggleButtonsView,
} from '../../lib';

describe('Dropdown', () => {
  describe('DropdownModel', () => {
    it('should be createable', () => {
      const model = createTestModel(DropdownModel);
      expect(model).to.be.an.instanceof(DropdownModel);
      expect(model.get('index')).to.equal('');
      expect(model.get('_options_labels')).to.eql([]);
    });

    it('should be creatable with a state', () => {
      const state = { _options_labels: ['A', 'B', 'C'], index: 1 };
      const model = createTestModel(DropdownModel, state);
      expect(model).to.be.an.instanceof(DropdownModel);
      expect(model.get('index')).to.equal(1);
      expect(model.get('_options_labels')).to.eql(['A', 'B', 'C']);
    });
  });

  describe('DropdownView', () => {
    it('should be createable', async () => {
      const model = createTestModel(DropdownModel);
      const view = await createTestView(model, DropdownView);
      expect(view).to.be.an.instanceof(DropdownView);
      expect(view.model).to.equal(model);
    });

    it('should handle a set independent of order', async () => {
      const model = createTestModel(DropdownModel);
      const view = await createTestView(model, DropdownView);
      expect(view).to.be.an.instanceof(DropdownView);
      model.set_state({ _options_labels: ['A', 'B', 'C'], index: 1 });
      expect(view.listbox.selectedIndex).to.equal(1, 'order 1 failed');
      model.set_state({ _options_labels: [], index: null });
      expect(view.listbox.selectedIndex).to.equal(-1);
      model.set_state({ index: 1, _options_labels: ['A', 'B', 'C'] });
      expect(view.listbox.selectedIndex).to.equal(1, 'order 2 failed');
    });
  });
});

describe('Select', () => {
  describe('SelectModel', () => {
    it('should be createable', () => {
      const model = createTestModel(SelectModel);
      expect(model).to.be.an.instanceof(SelectModel);
      expect(model.get('index')).to.equal('');
      expect(model.get('_options_labels')).to.eql([]);
    });

    it('should be creatable with a state', () => {
      const state = { _options_labels: ['A', 'B', 'C'], index: 1 };
      const model = createTestModel(SelectModel, state);
      expect(model).to.be.an.instanceof(SelectModel);
      expect(model.get('index')).to.equal(1);
      expect(model.get('_options_labels')).to.eql(['A', 'B', 'C']);
    });
  });

  describe('SelectView', () => {
    it('should be createable', async () => {
      const model = createTestModel(SelectModel);
      const view = await createTestView(model, SelectView);
      expect(view).to.be.an.instanceof(SelectView);
      expect(view.model).to.equal(model);
    });

    it('should handle a set independent of order', async () => {
      const model = createTestModel(SelectModel);
      const view = await createTestView(model, SelectView);
      expect(view).to.be.an.instanceof(SelectView);
      model.set_state({ _options_labels: ['A', 'B', 'C'], index: 1 });
      expect(view.listbox.selectedIndex).to.equal(1, 'order 1 failed');
      model.set_state({ _options_labels: [], index: null });
      expect(view.listbox.selectedIndex).to.equal(-1);
      model.set_state({ index: 1, _options_labels: ['A', 'B', 'C'] });
      expect(view.listbox.selectedIndex).to.equal(1, 'order 2 failed');
    });
  });
});

describe('SelectMultiple', () => {
  describe('SelectMultipleModel', () => {
    it('should be createable', () => {
      const model = createTestModel(SelectMultipleModel);
      expect(model).to.be.an.instanceof(SelectMultipleModel);
      expect(model.get('index')).to.equal('');
      expect(model.get('_options_labels')).to.eql([]);
    });

    it('should be creatable with a state', () => {
      const state = { _options_labels: ['A', 'B', 'C'], index: 1 };
      const model = createTestModel(SelectMultipleModel, state);
      expect(model).to.be.an.instanceof(SelectMultipleModel);
      expect(model.get('index')).to.equal(1);
      expect(model.get('_options_labels')).to.eql(['A', 'B', 'C']);
    });
  });

  describe('SelectMultipleView', () => {
    it('should be createable', async () => {
      const model = createTestModel(SelectMultipleModel);
      const view = await createTestView(model, SelectMultipleView);
      expect(view).to.be.an.instanceof(SelectMultipleView);
      expect(view.model).to.equal(model);
    });

    it('should handle a set independent of order', async () => {
      const model = createTestModel(SelectMultipleModel);
      const view = await createTestView(model, SelectMultipleView);
      expect(view).to.be.an.instanceof(SelectMultipleView);
      model.set_state({ _options_labels: ['A', 'B', 'C'], index: [1, 2] });
      expect([...view.listbox.selectedOptions].map((o) => o.index)).to.eql(
        [1, 2],
        'order 1 failed'
      );
      model.set_state({ _options_labels: [], index: null });
      expect([...view.listbox.selectedOptions].map((o) => o.index)).to.eql([]);
      model.set_state({ index: [1, 2], _options_labels: ['A', 'B', 'C'] });
      expect([...view.listbox.selectedOptions].map((o) => o.index)).to.eql(
        [1, 2],
        'order 2 failed'
      );
    });
  });
});

describe('ToggleButtonsView', () => {
  it('tracks the pressed button when icon-only labels repeat', async () => {
    const model = createTestModel(ToggleButtonsModel, {
      _options_labels: ['', ''],
      icons: ['home', 'arrow-left'],
      index: 0,
    });
    const view = await createTestView(model, ToggleButtonsView);
    const pressed = () =>
      Array.from(view.buttongroup.querySelectorAll('button')).map((button) =>
        button.getAttribute('aria-pressed')
      );

    expect(pressed()).to.eql(['true', 'false']);
    model.set_state({ index: 1 });
    expect(pressed()).to.eql(['false', 'true']);
    model.set_state({ index: null });
    expect(pressed()).to.eql(['false', 'false']);
  });

  it('keeps buttons when the selection changes', async () => {
    const model = createTestModel(ToggleButtonsModel, {
      _options_labels: ['A', 'B'],
      tooltips: ['First', 'Second'],
      index: 0,
    });
    const view = await createTestView(model, ToggleButtonsView);
    const buttons = view.buttongroup.getElementsByTagName('button');
    const first = buttons[0];

    model.set_state({ index: 1 });
    expect(buttons[0]).to.equal(first);
    expect(first.getAttribute('aria-pressed')).to.equal('false');
    expect(buttons[1].getAttribute('aria-pressed')).to.equal('true');

    model.set_state({ disabled: true, tooltips: ['Updated'] });
    expect(first.disabled).to.equal(true);
    expect(first.title).to.equal('Updated');
    expect(buttons[1].hasAttribute('title')).to.equal(false);

    model.set_state({ _options_labels: [], index: null });
    expect(buttons.length).to.equal(0);
  });
});
