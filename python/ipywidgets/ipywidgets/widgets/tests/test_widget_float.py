# Copyright (c) Jupyter Development Team.
# Distributed under the terms of the Modified BSD License.

from unittest import TestCase

from traitlets import TraitError

from ipywidgets import BoundedFloatText, FloatSlider


class TestFloatSlider(TestCase):

    def test_construction(self):
        FloatSlider()

    def test_construction_readout_format(self):
        slider = FloatSlider(readout_format='$.1f')
        assert slider.get_state()['readout_format'] == '$.1f'

    def test_construction_invalid_readout_format(self):
        with self.assertRaises(TraitError):
            FloatSlider(readout_format='broken')


class TestBoundedFloatText(TestCase):

    def test_construction(self):
        BoundedFloatText()

    def test_no_upper_bound(self):
        widget = BoundedFloatText(value=0, min=0, max=None)
        assert widget.max is None
        widget.value = 1e9
        assert widget.value == 1e9

    def test_no_lower_bound(self):
        widget = BoundedFloatText(value=0, min=None, max=10)
        assert widget.min is None
        widget.value = -1e9
        assert widget.value == -1e9

    def test_no_bounds(self):
        widget = BoundedFloatText(value=0, min=None, max=None)
        widget.value = -1e9
        assert widget.value == -1e9
        widget.value = 1e9
        assert widget.value == 1e9

    def test_finite_bound_still_clamps(self):
        widget = BoundedFloatText(value=0, min=None, max=10)
        widget.value = 100
        assert widget.value == 10
        widget = BoundedFloatText(value=0, min=-10, max=None)
        widget.value = -100
        assert widget.value == -10

    def test_finite_bounds_still_conflict(self):
        with self.assertRaises(TraitError):
            BoundedFloatText(min=10, max=0)

    def test_clearing_bound(self):
        widget = BoundedFloatText(value=5, min=0, max=10)
        widget.max = None
        widget.value = 100
        assert widget.value == 100
        widget.min = None
        widget.value = -100
        assert widget.value == -100

    def test_slider_requires_finite_bounds(self):
        with self.assertRaises(TraitError):
            FloatSlider(max=None)
        with self.assertRaises(TraitError):
            FloatSlider(min=None)
