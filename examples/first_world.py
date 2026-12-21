"""Reproduce the homepage figure locally with Phenomos 0.1.1. No model required."""

import json

from phenomos import open_world
from phenomos.examples import tracer_conversion


def readings():
    """Change only the link opening. Sample independent forks with the same noise."""
    response = {}
    protocol = tracer_conversion.STUDIO_PROTOCOL
    with open_world(*tracer_conversion.operating_world(), seed=11) as initial:
        for opening in protocol["comparison"]["values"]:
            series = []
            for seconds in range(0, 181, 30):
                with initial.fork() as branch:
                    actions = [{"operation": "set_diffusion_opening", "opening": opening}]
                    if seconds:
                        actions.append({"operation": "wait", "duration_s": seconds})
                    actions.append({"operation": "select_vessel", "vessel": "receiver"})
                    for action in actions:
                        receipt = branch.do(action)
                        if not receipt:
                            raise RuntimeError(receipt.text)
                    value = branch.read("bench_spectrometer")["absorbance"].value
                    if value is None:
                        raise RuntimeError("No absorbance reading")
                    series.append(round(value, 6))
            response[str(round(opening * 100))] = series
    return response


if __name__ == "__main__":
    print(json.dumps(readings(), indent=2))
