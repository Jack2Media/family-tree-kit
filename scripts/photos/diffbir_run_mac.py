"""Run DiffBIR's inference.py on a Mac (CPU or MPS) without editing the vetted repo files (tested on an M2 Max, 17 Nov 2026).

The 2025 code measures graphics memory with Nvidia-only calls (torch.cuda.synchronize / max_memory_allocated) even when
--device is mps or cpu; on a Mac those raise "Torch not compiled with CUDA enabled". Here they become harmless no-ops.
Copy this file to ~/tools/diffbir/run_mac.py (next to DiffBIR's inference.py), then:
Usage: ~/tools/diffbir/venv/bin/python ~/tools/diffbir/run_mac.py <the usual inference.py arguments>
"""
import os, runpy, sys
# torch 2.2 lacks a few ops on the Mac's graphics chip (e.g. aten::_upsample_bicubic2d_aa): run just those on the CPU
os.environ.setdefault("PYTORCH_ENABLE_MPS_FALLBACK", "1")
import torch

torch.cuda.synchronize = lambda *a, **k: None
torch.cuda.max_memory_allocated = lambda *a, **k: 0
torch.cuda.reset_peak_memory_stats = lambda *a, **k: None
# torch 2.2 has no autocast for "mps" (loop.py wraps sampling in torch.autocast(device, dtype)); we run fp32, so on the Mac's
# graphics chip autocast is simply skipped. CPU and CUDA keep the real one. (17 Nov: the first overnight runs failed on this.)
import contextlib
_autocast = torch.autocast
def _autocast_mac(device_type=None, *a, **k):
    return contextlib.nullcontext() if str(device_type).startswith("mps") else _autocast(device_type, *a, **k)
torch.autocast = _autocast_mac
here = os.path.dirname(os.path.abspath(__file__))
os.chdir(here)
sys.path.insert(0, here)
sys.argv = [os.path.join(here, "inference.py")] + sys.argv[1:]
runpy.run_path(sys.argv[0], run_name="__main__")
