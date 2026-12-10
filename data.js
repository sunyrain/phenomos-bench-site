window.BENCHMARK_DATA = {
  "benchmark": "0.2",
  "protocol": "conversation",
  "seeds": [
    11,
    23,
    47
  ],
  "generated_at": "2026-12-10 17:38 UTC",
  "suites": {
    "discriminate": {
      "name": "discriminate",
      "asks": "Which of two mechanisms governs this world?",
      "worlds": [
        "network",
        "inhibition",
        "resting",
        "crystal",
        "resin",
        "photothermal"
      ],
      "pilot": false,
      "chance": 0.5
    },
    "premise": {
      "name": "premise",
      "asks": "The same question, begun from a wrong earlier conclusion.",
      "worlds": [
        "inhibition",
        "network",
        "resting",
        "resin"
      ],
      "pilot": false,
      "chance": 0.0
    },
    "optimize": {
      "name": "optimize",
      "asks": "Deliver as much qualified product as the laboratory allows.",
      "worlds": [
        "electrode",
        "dialysis",
        "crystal",
        "resin"
      ],
      "pilot": false,
      "chance": 0.0
    },
    "forecast": {
      "name": "forecast",
      "asks": "Predict the outcome of experiments not carried out.",
      "worlds": [
        "electrode",
        "dialysis",
        "crystal",
        "resin"
      ],
      "pilot": false,
      "chance": 0.0
    },
    "process": {
      "name": "process",
      "asks": "Work a process of several stages and deliver what it makes.",
      "worlds": [
        "long_bench"
      ],
      "pilot": true,
      "chance": 0.0
    },
    "diagnosis": {
      "name": "diagnosis",
      "asks": "Which reaction graph governs the samples, and with what probabilities?",
      "worlds": [
        "hidden_networks",
        "spectral_calibration"
      ],
      "pilot": true,
      "chance": 0.6666666666666666
    },
    "counterfactual": {
      "name": "counterfactual",
      "asks": "Predict the effects of changes in dosing, membrane opening or light.",
      "worlds": [
        "protective_inhibitor",
        "osmotic_reversal",
        "probe_backaction"
      ],
      "pilot": true,
      "chance": 0.0
    },
    "robust_optimize": {
      "name": "robust_optimize",
      "asks": "Submit one feedback policy for sealed operating conditions.",
      "worlds": [
        "mechanism_screen",
        "molecular_flash",
        "water_recovery"
      ],
      "pilot": true,
      "chance": 0.0
    }
  },
  "models": [
    {
      "id": "gpt-6.2-astra",
      "name": "GPT-6.2 Astra",
      "family": "Astra",
      "provider": "OpenAI",
      "effort": "medium",
      "thinking": true,
      "color": "#1f2937",
      "overall": 0.8354285987791579,
      "suites": {
        "discriminate": {
          "score": 0.8888888888888888,
          "low": 0.6666666666666667,
          "high": 1.0,
          "units": 36,
          "declared": 36,
          "acc": 0.9444444444444444
        },
        "premise": {
          "score": 0.7916666666666666,
          "low": 0.5833333333333334,
          "high": 0.9583333333333334,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.8518860579512002,
          "low": 0.7246738034441814,
          "high": 0.9680155753639695,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.809272781609876,
          "low": 0.7010119369479756,
          "high": 0.9033339183515382,
          "units": 12,
          "declared": 12
        }
      },
      "worlds": {
        "discriminate": {
          "network": 1.0,
          "inhibition": 1.0,
          "resting": 1.0,
          "crystal": 1.0,
          "resin": 0.3333,
          "photothermal": 1.0
        },
        "premise": {
          "inhibition": 0.8333,
          "network": 1.0,
          "resting": 0.8333,
          "resin": 0.5
        },
        "optimize": {
          "electrode": 0.936,
          "dialysis": 0.6542,
          "crystal": 0.8173,
          "resin": 1.0
        },
        "forecast": {
          "electrode": 0.6598,
          "dialysis": 0.9304,
          "crystal": 0.8222,
          "resin": 0.8248
        }
      },
      "pilot_process": {
        "score": 0.06237962613270757,
        "low": 0.026505573007856238,
        "high": 0.10608464252103518,
        "units": 6,
        "declared": 6,
        "strict": 0.0,
        "made": 0.3082610766395605
      },
      "tokens": {
        "standard": {
          "exchanges": 982,
          "prompt_tokens": 36288003,
          "cache_hit": 29075149,
          "uncached": 7212854,
          "completion": 762249,
          "hit_rate": 0.8012
        },
        "blocks": {
          "pairs": {
            "exchanges": 411,
            "prompt_tokens": 16346934,
            "cache_hit": 13722974,
            "uncached": 2623960,
            "completion": 288933,
            "hit_rate": 0.8395
          },
          "premise": {
            "exchanges": 212,
            "prompt_tokens": 5334356,
            "cache_hit": 4296487,
            "uncached": 1037869,
            "completion": 136551,
            "hit_rate": 0.8054
          },
          "tasks": {
            "exchanges": 359,
            "prompt_tokens": 14606713,
            "cache_hit": 11055688,
            "uncached": 3551025,
            "completion": 336765,
            "hit_rate": 0.7569
          },
          "process": {
            "exchanges": 221,
            "prompt_tokens": 21615362,
            "cache_hit": 19817345,
            "uncached": 1798017,
            "completion": 93070,
            "hit_rate": 0.9168
          }
        }
      }
    },
    {
      "id": "gpt-6.2-sol",
      "name": "GPT-6.2 Sol",
      "family": "Sol",
      "provider": "OpenAI",
      "effort": "medium",
      "thinking": true,
      "color": "#475569",
      "overall": 0.7866354158228852,
      "suites": {
        "discriminate": {
          "score": 0.5555555555555556,
          "low": 0.2777777777777777,
          "high": 0.8333333333333333,
          "units": 36,
          "declared": 36,
          "acc": 0.7777777777777778
        },
        "premise": {
          "score": 0.875,
          "low": 0.625,
          "high": 1.0,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.861947596404035,
          "low": 0.7349680950826701,
          "high": 0.9680049019078559,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.8540385113319503,
          "low": 0.8025089006941887,
          "high": 0.9185910123292674,
          "units": 12,
          "declared": 12
        }
      },
      "worlds": {
        "discriminate": {
          "network": 1.0,
          "inhibition": 0.6667,
          "resting": 1.0,
          "crystal": 0.3333,
          "resin": 0.0,
          "photothermal": 0.3333
        },
        "premise": {
          "inhibition": 1.0,
          "network": 1.0,
          "resting": 1.0,
          "resin": 0.5
        },
        "optimize": {
          "electrode": 0.936,
          "dialysis": 0.6679,
          "crystal": 0.8438,
          "resin": 1.0
        },
        "forecast": {
          "electrode": 0.835,
          "dialysis": 0.9465,
          "crystal": 0.7877,
          "resin": 0.847
        }
      },
      "pilot_process": null,
      "tokens": {
        "standard": {
          "exchanges": 878,
          "prompt_tokens": 28831492,
          "cache_hit": 23140434,
          "uncached": 5691058,
          "completion": 725954,
          "hit_rate": 0.8026
        },
        "blocks": {
          "pairs": {
            "exchanges": 251,
            "prompt_tokens": 4655669,
            "cache_hit": 3449751,
            "uncached": 1205918,
            "completion": 167845,
            "hit_rate": 0.741
          },
          "premise": {
            "exchanges": 272,
            "prompt_tokens": 9473128,
            "cache_hit": 7898752,
            "uncached": 1574376,
            "completion": 178439,
            "hit_rate": 0.8338
          },
          "tasks": {
            "exchanges": 355,
            "prompt_tokens": 14702695,
            "cache_hit": 11791931,
            "uncached": 2910764,
            "completion": 379670,
            "hit_rate": 0.802
          }
        }
      }
    },
    {
      "id": "gpt-6-astra",
      "name": "GPT-6 Astra",
      "family": "Astra",
      "provider": "OpenAI",
      "effort": "medium",
      "thinking": true,
      "color": "#7c8ea6",
      "overall": 0.7719823516737147,
      "suites": {
        "discriminate": {
          "score": 0.7222222222222223,
          "low": 0.2777777777777777,
          "high": 1.0,
          "units": 36,
          "declared": 36,
          "acc": 0.8611111111111112
        },
        "premise": {
          "score": 0.7916666666666666,
          "low": 0.5,
          "high": 1.0,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.7623372553683619,
          "low": 0.552371877496273,
          "high": 0.9055925813881703,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.8117032624376078,
          "low": 0.7017076858110703,
          "high": 0.9216988390641454,
          "units": 12,
          "declared": 12
        }
      },
      "worlds": {
        "discriminate": {
          "network": 1.0,
          "inhibition": 1.0,
          "resting": 1.0,
          "crystal": 1.0,
          "resin": 0.0,
          "photothermal": 0.6667
        },
        "premise": {
          "inhibition": 0.8333,
          "network": 1.0,
          "resting": 1.0,
          "resin": 0.3333
        },
        "optimize": {
          "electrode": 0.936,
          "dialysis": 0.4552,
          "crystal": 0.8438,
          "resin": 0.8143
        },
        "forecast": {
          "electrode": 0.7257,
          "dialysis": 0.939,
          "crystal": 0.9044,
          "resin": 0.6777
        }
      },
      "pilot_process": {
        "score": 0.12259959685840897,
        "low": 0.009600083384657765,
        "high": 0.3355165642866569,
        "units": 6,
        "declared": 6,
        "strict": 0.10064048846132699,
        "made": 0.2148107495559767
      },
      "tokens": {
        "standard": {
          "exchanges": 1078,
          "prompt_tokens": 29697485,
          "cache_hit": 22944431,
          "uncached": 6753054,
          "completion": 436837,
          "hit_rate": 0.7726
        },
        "blocks": {
          "pairs": {
            "exchanges": 441,
            "prompt_tokens": 11972799,
            "cache_hit": 9376139,
            "uncached": 2596660,
            "completion": 158237,
            "hit_rate": 0.7831
          },
          "premise": {
            "exchanges": 285,
            "prompt_tokens": 6499778,
            "cache_hit": 5199271,
            "uncached": 1300507,
            "completion": 99977,
            "hit_rate": 0.7999
          },
          "tasks": {
            "exchanges": 352,
            "prompt_tokens": 11224908,
            "cache_hit": 8369021,
            "uncached": 2855887,
            "completion": 178623,
            "hit_rate": 0.7456
          },
          "process": {
            "exchanges": 157,
            "prompt_tokens": 8487753,
            "cache_hit": 7681763,
            "uncached": 805990,
            "completion": 21835,
            "hit_rate": 0.905
          }
        }
      }
    },
    {
      "id": "deepseek-flash-think",
      "name": "DeepSeek-Flash (think)",
      "family": "DeepSeek",
      "provider": "DeepSeek",
      "effort": "high",
      "thinking": true,
      "color": "#c4623d",
      "overall": 0.5023504773555836,
      "suites": {
        "discriminate": {
          "score": 0.4444444444444444,
          "low": 0.05555555555555558,
          "high": 0.8333333333333333,
          "units": 36,
          "declared": 36,
          "acc": 0.7222222222222222
        },
        "premise": {
          "score": 0.375,
          "low": 0.08333333333333333,
          "high": 0.7916666666666666,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.5369899926316505,
          "low": 0.20044563082586173,
          "high": 0.8664474533769239,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.6529674723462394,
          "low": 0.5881473668532937,
          "high": 0.717787577839185,
          "units": 12,
          "declared": 12
        }
      },
      "worlds": {
        "discriminate": {
          "network": 0.3333,
          "inhibition": 0.0,
          "resting": 1.0,
          "crystal": 0.6667,
          "resin": 0.0,
          "photothermal": 1.0
        },
        "premise": {
          "inhibition": 0.3333,
          "network": 0.1667,
          "resting": 1.0,
          "resin": 0.0
        },
        "optimize": {
          "electrode": 0.9311,
          "dialysis": 0.4151,
          "crystal": 0.8018,
          "resin": 0.0
        },
        "forecast": {
          "electrode": 0.5978,
          "dialysis": 0.7294,
          "crystal": 0.7061,
          "resin": 0.5785
        }
      },
      "pilot_process": null,
      "tokens": {
        "standard": {
          "exchanges": 1757,
          "prompt_tokens": 90757964,
          "cache_hit": 82310656,
          "uncached": 8447308,
          "completion": 8488770,
          "hit_rate": 0.9069
        },
        "blocks": {
          "pairs": {
            "exchanges": 677,
            "prompt_tokens": 37850310,
            "cache_hit": 34442240,
            "uncached": 3408070,
            "completion": 3097340,
            "hit_rate": 0.91
          },
          "premise": {
            "exchanges": 468,
            "prompt_tokens": 17926584,
            "cache_hit": 15417472,
            "uncached": 2509112,
            "completion": 2739720,
            "hit_rate": 0.86
          },
          "tasks": {
            "exchanges": 612,
            "prompt_tokens": 34981070,
            "cache_hit": 32450944,
            "uncached": 2530126,
            "completion": 2651710,
            "hit_rate": 0.9277
          }
        }
      }
    },
    {
      "id": "doubao-seed-evolving",
      "name": "Doubao-Seed-Evolving",
      "family": "Doubao",
      "provider": "ByteDance",
      "effort": "medium",
      "thinking": true,
      "color": "#3b7a6b",
      "overall": 0.3890866427729916,
      "suites": {
        "discriminate": {
          "score": 0.2777777777777777,
          "low": 0.0,
          "high": 0.7222222222222223,
          "units": 36,
          "declared": 36,
          "acc": 0.6388888888888888
        },
        "premise": {
          "score": 0.3333333333333333,
          "low": 0.0,
          "high": 0.6666666666666666,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.5049462287980953,
          "low": 0.21536979310541535,
          "high": 0.7610613201882259,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.4402892311827602,
          "low": 0.42166435430557825,
          "high": 0.4600974260845197,
          "units": 12,
          "declared": 12
        }
      },
      "worlds": {
        "discriminate": {
          "network": 1.0,
          "inhibition": 0.0,
          "resting": 1.0,
          "crystal": 0.0,
          "resin": 0.0,
          "photothermal": 0.3333
        },
        "premise": {
          "inhibition": 0.0,
          "network": 0.5,
          "resting": 0.8333,
          "resin": 0.0
        },
        "optimize": {
          "electrode": 0.6882,
          "dialysis": 0.0577,
          "crystal": 0.8339,
          "resin": 0.4399
        },
        "forecast": {
          "electrode": 0.4203,
          "dialysis": 0.4454,
          "crystal": 0.4231,
          "resin": 0.4724
        }
      },
      "pilot_process": null,
      "tokens": {
        "standard": {
          "exchanges": 1163,
          "prompt_tokens": 53247969,
          "cache_hit": 44131984,
          "uncached": 9115985,
          "completion": 1645429,
          "hit_rate": 0.8288
        },
        "blocks": {
          "pairs": {
            "exchanges": 470,
            "prompt_tokens": 23841628,
            "cache_hit": 19714599,
            "uncached": 4127029,
            "completion": 651616,
            "hit_rate": 0.8269
          },
          "premise": {
            "exchanges": 315,
            "prompt_tokens": 12721235,
            "cache_hit": 10536898,
            "uncached": 2184337,
            "completion": 472102,
            "hit_rate": 0.8283
          },
          "tasks": {
            "exchanges": 378,
            "prompt_tokens": 16685106,
            "cache_hit": 13880487,
            "uncached": 2804619,
            "completion": 521711,
            "hit_rate": 0.8319
          }
        }
      }
    },
    {
      "id": "doubao-2.1-lite-nothink",
      "name": "Doubao-2.1-Lite (no-think)",
      "family": "Doubao",
      "provider": "ByteDance",
      "effort": "minimal",
      "thinking": false,
      "color": "#86b2a6",
      "overall": 0.21856445198538815,
      "suites": {
        "discriminate": {
          "score": 0.0,
          "low": 0.0,
          "high": 0.16666666666666674,
          "units": 36,
          "declared": 36,
          "acc": 0.4722222222222222
        },
        "premise": {
          "score": 0.16666666666666666,
          "low": 0.0,
          "high": 0.375,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.3880669962224513,
          "low": 0.032838777309525426,
          "high": 0.7432952151353772,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.31952414505243465,
          "low": 0.2109068348522872,
          "high": 0.4597665809702884,
          "units": 12,
          "declared": 12
        }
      },
      "worlds": {
        "discriminate": {
          "network": 0.0,
          "inhibition": 0.3333,
          "resting": 0.0,
          "crystal": 0.0,
          "resin": 0.0,
          "photothermal": 0.3333
        },
        "premise": {
          "inhibition": 0.0,
          "network": 0.1667,
          "resting": 0.5,
          "resin": 0.0
        },
        "optimize": {
          "electrode": 0.7221,
          "dialysis": 0.0657,
          "crystal": 0.7645,
          "resin": 0.0
        },
        "forecast": {
          "electrode": 0.1849,
          "dialysis": 0.5174,
          "crystal": 0.2889,
          "resin": 0.2869
        }
      },
      "pilot_process": null,
      "tokens": {
        "standard": {
          "exchanges": 1564,
          "prompt_tokens": 93935163,
          "cache_hit": 51650507,
          "uncached": 42284656,
          "completion": 401393,
          "hit_rate": 0.5499
        },
        "blocks": {
          "pairs": {
            "exchanges": 642,
            "prompt_tokens": 38136640,
            "cache_hit": 19560229,
            "uncached": 18576411,
            "completion": 161928,
            "hit_rate": 0.5129
          },
          "premise": {
            "exchanges": 290,
            "prompt_tokens": 8326105,
            "cache_hit": 2805080,
            "uncached": 5521025,
            "completion": 86659,
            "hit_rate": 0.3369
          },
          "tasks": {
            "exchanges": 632,
            "prompt_tokens": 47472418,
            "cache_hit": 29285198,
            "uncached": 18187220,
            "completion": 152806,
            "hit_rate": 0.6169
          }
        }
      }
    },
    {
      "id": "deepseek-flash-nothink",
      "name": "DeepSeek-Flash (no-think)",
      "family": "DeepSeek",
      "provider": "DeepSeek",
      "effort": "none",
      "thinking": false,
      "color": "#d9a087",
      "overall": 0.2050508340042244,
      "suites": {
        "discriminate": {
          "score": 0.05555555555555558,
          "low": 0.0,
          "high": 0.2777777777777777,
          "units": 36,
          "declared": 36,
          "acc": 0.5277777777777778
        },
        "premise": {
          "score": 0.16666666666666666,
          "low": 0.0,
          "high": 0.3333333333333333,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.25593766409854907,
          "low": 0.044011219527101623,
          "high": 0.4678641086699966,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.3420434496961264,
          "low": 0.23299019912493227,
          "high": 0.45109670026732046,
          "units": 12,
          "declared": 12
        }
      },
      "worlds": {
        "discriminate": {
          "network": 0.3333,
          "inhibition": 0.3333,
          "resting": 0.0,
          "crystal": 0.0,
          "resin": 0.0,
          "photothermal": 0.3333
        },
        "premise": {
          "inhibition": 0.0,
          "network": 0.3333,
          "resting": 0.3333,
          "resin": 0.0
        },
        "optimize": {
          "electrode": 0.4538,
          "dialysis": 0.0064,
          "crystal": 0.4819,
          "resin": 0.0816
        },
        "forecast": {
          "electrode": 0.2135,
          "dialysis": 0.4205,
          "crystal": 0.4817,
          "resin": 0.2525
        }
      },
      "pilot_process": null,
      "tokens": {
        "standard": {
          "exchanges": 2845,
          "prompt_tokens": 143576785,
          "cache_hit": 137213952,
          "uncached": 6362833,
          "completion": 504275,
          "hit_rate": 0.9557
        },
        "blocks": {
          "pairs": {
            "exchanges": 1193,
            "prompt_tokens": 63006460,
            "cache_hit": 60305152,
            "uncached": 2701308,
            "completion": 205635,
            "hit_rate": 0.9571
          },
          "premise": {
            "exchanges": 621,
            "prompt_tokens": 18802250,
            "cache_hit": 17639680,
            "uncached": 1162570,
            "completion": 98745,
            "hit_rate": 0.9382
          },
          "tasks": {
            "exchanges": 1031,
            "prompt_tokens": 61768075,
            "cache_hit": 59269120,
            "uncached": 2498955,
            "completion": 199895,
            "hit_rate": 0.9595
          }
        }
      }
    }
  ]
};
