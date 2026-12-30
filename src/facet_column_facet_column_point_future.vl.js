import * as vl from 'vega-lite-api';

/**
 * Write a Node.JS function that uses the vega-lite-api library to
 * generate and return the vega-lite JSON spec below.
 */

export default function chart() {
	return vl
		.data('data/cars.json')
		.facet({ column: { field: 'Origin' } })
		.spec(
			vl
				.markPoint()
				.encode(
					vl.x().fieldQ('Horsepower'),
					vl.y().fieldQ('Acceleration')
				)
				.facet({ column: { field: 'Cylinders' } })
		)
		.toSpec();
}

/*
{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "data": {"url": "data/cars.json"},
  "facet": {"column": {"field": "Origin"}},
  "spec": {
    "facet": {"column": {"field": "Cylinders"}},
    "spec": {
      "mark": "point",
      "encoding": {
        "x": {"field": "Horsepower", "type": "quantitative"},
        "y": {"field": "Acceleration", "type": "quantitative"}
      }
    }
  }
}
*/
