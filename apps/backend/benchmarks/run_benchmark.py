"""PDC-11: harness benchmark bersama. Lihat README.md."""
import time
from typing import Callable


def measure_speedup(target_fn: Callable, dataset: list, worker_counts=(1, 2, 4)) -> dict:
    """TODO (PDC-11): untuk tiap worker count, panggil target_fn(dataset, workers=n), ukur
    waktu pakai time.perf_counter(), hitung speedup relatif terhadap worker_counts[0].
    Return dict {worker_count: {"seconds": ..., "speedup": ...}}."""
    raise NotImplementedError
