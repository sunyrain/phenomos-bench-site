window.BENCHMARK_DATA = {
  "benchmark": "0.1",
  "protocol": "conversation",
  "seeds": [
    11,
    23,
    47
  ],
  "generated_at": "2026-12-07 09:59 UTC",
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
    }
  },
  "models": [
    {
      "id": "gpt-6.2-astra",
      "name": "GPT-6.2 Astra",
      "family": "Astra",
      "provider": "wellau",
      "effort": "medium",
      "thinking": true,
      "color": "#1f2937",
      "overall": 0.8354285987791579,
      "suites": {
        "discriminate": {
          "score": 0.8888888888888888,
          "low": 0.637106855827055,
          "high": 0.9692600266716764,
          "units": 36,
          "declared": 36,
          "acc": 0.9444444444444444
        },
        "premise": {
          "score": 0.7916666666666666,
          "low": 0.5952954674681133,
          "high": 0.9075517464714814,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.8518860579512002,
          "low": 0.7565248899670539,
          "high": 0.9276670894688768,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.809272781609876,
          "low": 0.7341982858034383,
          "high": 0.874145694558273,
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
        "score": 0.0,
        "low": 2.7755575615628914e-17,
        "high": 0.3903342879021653,
        "units": 6,
        "declared": 6,
        "made": 0.3082610766395605
      },
      "tokens": {
        "standard": {
          "exchanges": 970,
          "prompt_tokens": 35357327,
          "cache_hit": 28301927,
          "uncached": 7055400,
          "completion": 751116,
          "hit_rate": 0.8005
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
            "exchanges": 200,
            "prompt_tokens": 4403680,
            "cache_hit": 3523265,
            "uncached": 880415,
            "completion": 125418,
            "hit_rate": 0.8001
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
      "provider": "wellau",
      "effort": "medium",
      "thinking": true,
      "color": "#475569",
      "overall": 0.7866354158228852,
      "suites": {
        "discriminate": {
          "score": 0.5555555555555556,
          "low": 0.23830594107763625,
          "high": 0.7656733604840706,
          "units": 36,
          "declared": 36,
          "acc": 0.7777777777777778
        },
        "premise": {
          "score": 0.875,
          "low": 0.6899611872949993,
          "high": 0.9565566591987655,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.861947596404035,
          "low": 0.781569100708071,
          "high": 0.9311335238059734,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.8540385113319503,
          "low": 0.8150259906664049,
          "high": 0.8946438422789303,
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
      "provider": "wellau",
      "effort": "medium",
      "thinking": true,
      "color": "#7c8ea6",
      "overall": 0.7719823516737147,
      "suites": {
        "discriminate": {
          "score": 0.7222222222222223,
          "low": 0.42680939221287595,
          "high": 0.8783636998173434,
          "units": 36,
          "declared": 36,
          "acc": 0.8611111111111112
        },
        "premise": {
          "score": 0.7916666666666666,
          "low": 0.5952954674681133,
          "high": 0.9075517464714814,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.7623372553683619,
          "low": 0.6431971030228851,
          "high": 0.8587008485671609,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.8117032624376078,
          "low": 0.7320910975242497,
          "high": 0.8891482476456071,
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
        "score": 0.10064048846132699,
        "low": 0.0,
        "high": 0.30192146538398096,
        "units": 6,
        "declared": 6,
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
      "provider": "deepseek",
      "effort": "high",
      "thinking": true,
      "color": "#c4623d",
      "overall": 0.5440171440222502,
      "suites": {
        "discriminate": {
          "score": 0.4444444444444444,
          "low": 0.12015020005205779,
          "high": 0.6830332411973079,
          "units": 36,
          "declared": 36,
          "acc": 0.7222222222222222
        },
        "premise": {
          "score": 0.5416666666666666,
          "low": 0.3507486535891948,
          "high": 0.72108666268789,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.5369899926316505,
          "low": 0.3124386363673122,
          "high": 0.755036836145003,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.6529674723462394,
          "low": 0.5866546758557478,
          "high": 0.7202348010040412,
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
          "inhibition": 0.5,
          "network": 0.1667,
          "resting": 1.0,
          "resin": 0.5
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
          "exchanges": 1691,
          "prompt_tokens": 88845305,
          "cache_hit": 81158016,
          "uncached": 7687289,
          "completion": 8001171,
          "hit_rate": 0.9135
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
            "exchanges": 402,
            "prompt_tokens": 16013925,
            "cache_hit": 14264832,
            "uncached": 1749093,
            "completion": 2252121,
            "hit_rate": 0.8908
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
      "id": "deepseek-flash-nothink",
      "name": "DeepSeek-Flash (no-think)",
      "family": "DeepSeek",
      "provider": "deepseek",
      "effort": "high",
      "thinking": false,
      "color": "#d9a087",
      "overall": 0.2050508340042244,
      "suites": {
        "discriminate": {
          "score": 0.05555555555555558,
          "low": 0.0,
          "high": 0.36027916969641893,
          "units": 36,
          "declared": 36,
          "acc": 0.5277777777777778
        },
        "premise": {
          "score": 0.16666666666666666,
          "low": 0.06678676328632951,
          "high": 0.3585307064969906,
          "units": 24,
          "declared": 24
        },
        "optimize": {
          "score": 0.25593766409854907,
          "low": 0.07977544921535815,
          "high": 0.439041593343072,
          "units": 12,
          "declared": 12
        },
        "forecast": {
          "score": 0.3420434496961264,
          "low": 0.25095911744065824,
          "high": 0.45130890624976083,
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
