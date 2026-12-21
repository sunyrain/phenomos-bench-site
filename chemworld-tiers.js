window.PHENOMOS_TIERS = {
  "schema": "phenomos-chemworld-tiers-summary-2",
  "date": "2026-12-19",
  "condition": {
    "edition": "phenomos-chemworld-tiers-1",
    "runtime": "22c9fe0ff6b15d0e0f33149eddf7fe33c6f5c2e1a9ebed5004255a5e5ca69726",
    "scorer": "ec0ea9ddbfd22ca966f7783691c914b873dcd101820b8a5d6c878d84039ea10e",
    "sigma": 3.0,
    "provider": "codex_subscription",
    "effort": "medium",
    "isolation": "structural"
  },
  "models": {
    "luna": "gpt-5.6-luna",
    "sol": "gpt-6-sol",
    "astra": "gpt-6.3-astra"
  },
  "tiers": {
    "foundation": {
      "protocol": "0ac441d966f0a387cd108bea5a84e8ade4226ce3d2e75d99235f274260cfdc0a",
      "sources": {
        "luna": {
          "protocol": "ff6770e2d3d26849f5fc03bdd3302c31f48f7cdbe8ba1fd5922d16c064cd2f98",
          "runtime": "07fe593c4a92d6a1b60c50ec54d3fcfba8d34a257c8c23acc62c953264006943",
          "score_protocol": "d37b135b93490113d4b080e55de5f0a7f1d4e95872dd4cf563b5f63a62be5fb8",
          "score_runtime": "c156d59cc8f8ccd1247508f511f22d2e8cbafc00cee8582ba01a453db89febaa"
        },
        "sol": {
          "protocol": "07d0f7e6fb5035971c89329cf7c9a7b4cd73f21e0747ef91e407f6000b33a596",
          "runtime": "1fdfcd9f963a85ec93e107c390a8fbbb9a78b33c7911b18c2036943cb1b3205a",
          "score_protocol": "d37b135b93490113d4b080e55de5f0a7f1d4e95872dd4cf563b5f63a62be5fb8",
          "score_runtime": "c156d59cc8f8ccd1247508f511f22d2e8cbafc00cee8582ba01a453db89febaa"
        },
        "astra": {
          "protocol": "ff6770e2d3d26849f5fc03bdd3302c31f48f7cdbe8ba1fd5922d16c064cd2f98",
          "runtime": "07fe593c4a92d6a1b60c50ec54d3fcfba8d34a257c8c23acc62c953264006943",
          "score_protocol": "d37b135b93490113d4b080e55de5f0a7f1d4e95872dd4cf563b5f63a62be5fb8",
          "score_runtime": "c156d59cc8f8ccd1247508f511f22d2e8cbafc00cee8582ba01a453db89febaa"
        }
      },
      "results": {
        "luna": {
          "all": {
            "sessions": 36,
            "evidence": 35,
            "correct": 20,
            "supported": 20
          },
          "labs": {
            "network": {
              "sessions": 6,
              "evidence": 6,
              "correct": 4,
              "supported": 4,
              "unanswered": 0,
              "usage": {
                "requests": 45,
                "input": 629011,
                "hit": 497726,
                "miss": 131285,
                "output": 17240,
                "total": 646251,
                "by_evidence": {
                  "through_separation": 197050,
                  "after_separation": 317153,
                  "no_separation": 0,
                  "closeout": 132048
                },
                "median": 100551.5,
                "peak_input": 27504,
                "service_seconds": 343,
                "reasoning_tokens": 10884
              },
              "by_mechanism": {
                "serial": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 1,
                  "supported": 1
                },
                "parallel": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 107,
              "valid_measurements": 35,
              "protocol_errors": 4,
              "refusals": 0
            },
            "inhibition": {
              "sessions": 6,
              "evidence": 6,
              "correct": 4,
              "supported": 4,
              "unanswered": 0,
              "usage": {
                "requests": 51,
                "input": 1047458,
                "hit": 882561,
                "miss": 164897,
                "output": 36397,
                "total": 1083855,
                "by_evidence": {
                  "through_separation": 77660,
                  "after_separation": 840228,
                  "no_separation": 0,
                  "closeout": 165967
                },
                "median": 74265.0,
                "peak_input": 50886,
                "service_seconds": 777,
                "reasoning_tokens": 24702
              },
              "by_mechanism": {
                "competitive": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 1,
                  "supported": 1
                },
                "uncompetitive": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 416,
              "valid_measurements": 130,
              "protocol_errors": 2,
              "refusals": 0
            },
            "resting": {
              "sessions": 6,
              "evidence": 6,
              "correct": 3,
              "supported": 3,
              "unanswered": 0,
              "usage": {
                "requests": 68,
                "input": 1448304,
                "hit": 1236341,
                "miss": 211963,
                "output": 58119,
                "total": 1506423,
                "by_evidence": {
                  "through_separation": 48644,
                  "after_separation": 1245134,
                  "no_separation": 0,
                  "closeout": 212645
                },
                "median": 202792.5,
                "peak_input": 55464,
                "service_seconds": 1117,
                "reasoning_tokens": 43620
              },
              "by_mechanism": {
                "monomer": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 0,
                  "supported": 0
                },
                "dimer": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 560,
              "valid_measurements": 159,
              "protocol_errors": 3,
              "refusals": 1
            },
            "crystal": {
              "sessions": 6,
              "evidence": 6,
              "correct": 4,
              "supported": 4,
              "unanswered": 0,
              "usage": {
                "requests": 56,
                "input": 1284158,
                "hit": 1049110,
                "miss": 235048,
                "output": 20246,
                "total": 1304404,
                "by_evidence": {
                  "through_separation": 147776,
                  "after_separation": 920250,
                  "no_separation": 0,
                  "closeout": 236378
                },
                "median": 198802.5,
                "peak_input": 51899,
                "service_seconds": 429,
                "reasoning_tokens": 12199
              },
              "by_mechanism": {
                "shallow": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 1,
                  "supported": 1
                },
                "steep": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 297,
              "valid_measurements": 121,
              "protocol_errors": 1,
              "refusals": 0
            },
            "resin": {
              "sessions": 6,
              "evidence": 5,
              "correct": 2,
              "supported": 2,
              "unanswered": 0,
              "usage": {
                "requests": 88,
                "input": 2850776,
                "hit": 2529143,
                "miss": 321633,
                "output": 35682,
                "total": 2886458,
                "by_evidence": {
                  "through_separation": 129295,
                  "after_separation": 2261113,
                  "no_separation": 172764,
                  "closeout": 323286
                },
                "median": 466690.5,
                "peak_input": 70248,
                "service_seconds": 714,
                "reasoning_tokens": 25903
              },
              "by_mechanism": {
                "distributed": {
                  "sessions": 3,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                },
                "retained": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 2,
                  "supported": 2
                }
              },
              "operations": 316,
              "valid_measurements": 83,
              "protocol_errors": 0,
              "refusals": 12
            },
            "photothermal": {
              "sessions": 6,
              "evidence": 6,
              "correct": 3,
              "supported": 3,
              "unanswered": 0,
              "usage": {
                "requests": 45,
                "input": 1048631,
                "hit": 840337,
                "miss": 208294,
                "output": 26826,
                "total": 1075457,
                "by_evidence": {
                  "through_separation": 222607,
                  "after_separation": 643317,
                  "no_separation": 0,
                  "closeout": 209533
                },
                "median": 114068.0,
                "peak_input": 56240,
                "service_seconds": 540,
                "reasoning_tokens": 16967
              },
              "by_mechanism": {
                "weak_return": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 0,
                  "supported": 0
                },
                "strong_return": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 359,
              "valid_measurements": 50,
              "protocol_errors": 0,
              "refusals": 3
            }
          },
          "plans": [],
          "frozen_discriminate_score": 0.11111111111111106,
          "usage": {
            "requests": 353,
            "input": 8308338,
            "hit": 7035218,
            "miss": 1273120,
            "output": 194510,
            "total": 8502848,
            "by_evidence": {
              "through_separation": 823032,
              "after_separation": 6227195,
              "no_separation": 172764,
              "closeout": 1279857
            },
            "median": 191411.5,
            "peak_input": 70248,
            "service_seconds": 3920,
            "reasoning_tokens": 134275
          },
          "interruptions": {}
        },
        "sol": {
          "all": {
            "sessions": 36,
            "evidence": 36,
            "correct": 32,
            "supported": 32
          },
          "labs": {
            "network": {
              "sessions": 6,
              "evidence": 6,
              "correct": 6,
              "supported": 6,
              "unanswered": 0,
              "usage": {
                "requests": 68,
                "input": 1309351,
                "hit": 1112453,
                "miss": 196898,
                "output": 21949,
                "total": 1331300,
                "by_evidence": {
                  "through_separation": 238713,
                  "after_separation": 886095,
                  "no_separation": 0,
                  "closeout": 206492
                },
                "median": 214566.0,
                "peak_input": 39924,
                "service_seconds": 414,
                "reasoning_tokens": 12964
              },
              "by_mechanism": {
                "serial": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "parallel": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 252,
              "valid_measurements": 106,
              "protocol_errors": 0,
              "refusals": 1
            },
            "inhibition": {
              "sessions": 6,
              "evidence": 6,
              "correct": 5,
              "supported": 5,
              "unanswered": 0,
              "usage": {
                "requests": 65,
                "input": 1272692,
                "hit": 1078554,
                "miss": 194138,
                "output": 50988,
                "total": 1323680,
                "by_evidence": {
                  "through_separation": 92636,
                  "after_separation": 1027757,
                  "no_separation": 0,
                  "closeout": 203287
                },
                "median": 243904.0,
                "peak_input": 45929,
                "service_seconds": 938,
                "reasoning_tokens": 38864
              },
              "by_mechanism": {
                "competitive": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "uncompetitive": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 2,
                  "supported": 2
                }
              },
              "operations": 448,
              "valid_measurements": 166,
              "protocol_errors": 0,
              "refusals": 1
            },
            "resting": {
              "sessions": 6,
              "evidence": 6,
              "correct": 6,
              "supported": 6,
              "unanswered": 0,
              "usage": {
                "requests": 35,
                "input": 407141,
                "hit": 308354,
                "miss": 98787,
                "output": 19898,
                "total": 427039,
                "by_evidence": {
                  "through_separation": 52295,
                  "after_separation": 264731,
                  "no_separation": 0,
                  "closeout": 110013
                },
                "median": 71932.0,
                "peak_input": 25101,
                "service_seconds": 363,
                "reasoning_tokens": 12640
              },
              "by_mechanism": {
                "monomer": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "dimer": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 209,
              "valid_measurements": 73,
              "protocol_errors": 0,
              "refusals": 0
            },
            "crystal": {
              "sessions": 6,
              "evidence": 6,
              "correct": 6,
              "supported": 6,
              "unanswered": 0,
              "usage": {
                "requests": 42,
                "input": 741619,
                "hit": 582505,
                "miss": 159114,
                "output": 10454,
                "total": 752073,
                "by_evidence": {
                  "through_separation": 153553,
                  "after_separation": 426684,
                  "no_separation": 0,
                  "closeout": 171836
                },
                "median": 132528.5,
                "peak_input": 31213,
                "service_seconds": 209,
                "reasoning_tokens": 4609
              },
              "by_mechanism": {
                "shallow": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "steep": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 143,
              "valid_measurements": 75,
              "protocol_errors": 0,
              "refusals": 0
            },
            "resin": {
              "sessions": 6,
              "evidence": 6,
              "correct": 3,
              "supported": 3,
              "unanswered": 0,
              "usage": {
                "requests": 103,
                "input": 4049484,
                "hit": 3652885,
                "miss": 396599,
                "output": 39678,
                "total": 4089162,
                "by_evidence": {
                  "through_separation": 100989,
                  "after_separation": 3579792,
                  "no_separation": 0,
                  "closeout": 408381
                },
                "median": 659319.5,
                "peak_input": 90080,
                "service_seconds": 784,
                "reasoning_tokens": 27763
              },
              "by_mechanism": {
                "distributed": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 0,
                  "supported": 0
                },
                "retained": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 536,
              "valid_measurements": 156,
              "protocol_errors": 0,
              "refusals": 5
            },
            "photothermal": {
              "sessions": 6,
              "evidence": 6,
              "correct": 6,
              "supported": 6,
              "unanswered": 0,
              "usage": {
                "requests": 40,
                "input": 705456,
                "hit": 543978,
                "miss": 161478,
                "output": 12891,
                "total": 718347,
                "by_evidence": {
                  "through_separation": 174665,
                  "after_separation": 369222,
                  "no_separation": 0,
                  "closeout": 174460
                },
                "median": 128777.5,
                "peak_input": 33313,
                "service_seconds": 247,
                "reasoning_tokens": 7228
              },
              "by_mechanism": {
                "weak_return": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "strong_return": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 167,
              "valid_measurements": 59,
              "protocol_errors": 0,
              "refusals": 0
            }
          },
          "plans": [],
          "frozen_discriminate_score": 0.7777777777777778,
          "usage": {
            "requests": 353,
            "input": 8485743,
            "hit": 7278729,
            "miss": 1207014,
            "output": 155858,
            "total": 8641601,
            "by_evidence": {
              "through_separation": 812851,
              "after_separation": 6554281,
              "no_separation": 0,
              "closeout": 1274469
            },
            "median": 141957.0,
            "peak_input": 90080,
            "service_seconds": 2955,
            "reasoning_tokens": 104068
          },
          "interruptions": {}
        },
        "astra": {
          "all": {
            "sessions": 36,
            "evidence": 36,
            "correct": 36,
            "supported": 36
          },
          "labs": {
            "network": {
              "sessions": 6,
              "evidence": 6,
              "correct": 6,
              "supported": 6,
              "unanswered": 0,
              "usage": {
                "requests": 29,
                "input": 362268,
                "hit": 245603,
                "miss": 116665,
                "output": 9127,
                "total": 371395,
                "by_evidence": {
                  "through_separation": 37792,
                  "after_separation": 217230,
                  "no_separation": 0,
                  "closeout": 116373
                },
                "median": 67438.0,
                "peak_input": 21963,
                "service_seconds": 211,
                "reasoning_tokens": 207
              },
              "by_mechanism": {
                "serial": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "parallel": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 159,
              "valid_measurements": 81,
              "protocol_errors": 0,
              "refusals": 0
            },
            "inhibition": {
              "sessions": 6,
              "evidence": 6,
              "correct": 6,
              "supported": 6,
              "unanswered": 0,
              "usage": {
                "requests": 32,
                "input": 331434,
                "hit": 226911,
                "miss": 104523,
                "output": 10919,
                "total": 342353,
                "by_evidence": {
                  "through_separation": 60580,
                  "after_separation": 177738,
                  "no_separation": 0,
                  "closeout": 104035
                },
                "median": 50405.0,
                "peak_input": 20998,
                "service_seconds": 248,
                "reasoning_tokens": 1053
              },
              "by_mechanism": {
                "competitive": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "uncompetitive": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 176,
              "valid_measurements": 53,
              "protocol_errors": 0,
              "refusals": 0
            },
            "resting": {
              "sessions": 6,
              "evidence": 6,
              "correct": 6,
              "supported": 6,
              "unanswered": 0,
              "usage": {
                "requests": 30,
                "input": 281593,
                "hit": 187227,
                "miss": 94366,
                "output": 10162,
                "total": 291755,
                "by_evidence": {
                  "through_separation": 46270,
                  "after_separation": 151535,
                  "no_separation": 0,
                  "closeout": 93950
                },
                "median": 49022.5,
                "peak_input": 17223,
                "service_seconds": 232,
                "reasoning_tokens": 816
              },
              "by_mechanism": {
                "monomer": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "dimer": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 141,
              "valid_measurements": 37,
              "protocol_errors": 0,
              "refusals": 0
            },
            "crystal": {
              "sessions": 6,
              "evidence": 6,
              "correct": 6,
              "supported": 6,
              "unanswered": 0,
              "usage": {
                "requests": 28,
                "input": 493618,
                "hit": 327411,
                "miss": 166207,
                "output": 7843,
                "total": 501461,
                "by_evidence": {
                  "through_separation": 114880,
                  "after_separation": 220718,
                  "no_separation": 0,
                  "closeout": 165863
                },
                "median": 78354.0,
                "peak_input": 34005,
                "service_seconds": 182,
                "reasoning_tokens": 119
              },
              "by_mechanism": {
                "shallow": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "steep": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 129,
              "valid_measurements": 77,
              "protocol_errors": 0,
              "refusals": 0
            },
            "resin": {
              "sessions": 6,
              "evidence": 6,
              "correct": 6,
              "supported": 6,
              "unanswered": 0,
              "usage": {
                "requests": 55,
                "input": 1998207,
                "hit": 1602893,
                "miss": 395314,
                "output": 22957,
                "total": 2021164,
                "by_evidence": {
                  "through_separation": 68604,
                  "after_separation": 1559336,
                  "no_separation": 0,
                  "closeout": 393224
                },
                "median": 312658.5,
                "peak_input": 87425,
                "service_seconds": 517,
                "reasoning_tokens": 2081
              },
              "by_mechanism": {
                "distributed": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "retained": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 871,
              "valid_measurements": 144,
              "protocol_errors": 0,
              "refusals": 0
            },
            "photothermal": {
              "sessions": 6,
              "evidence": 6,
              "correct": 6,
              "supported": 6,
              "unanswered": 0,
              "usage": {
                "requests": 33,
                "input": 596342,
                "hit": 418517,
                "miss": 177825,
                "output": 9874,
                "total": 606216,
                "by_evidence": {
                  "through_separation": 180933,
                  "after_separation": 248119,
                  "no_separation": 0,
                  "closeout": 177164
                },
                "median": 103911.0,
                "peak_input": 32463,
                "service_seconds": 237,
                "reasoning_tokens": 176
              },
              "by_mechanism": {
                "weak_return": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "strong_return": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                }
              },
              "operations": 213,
              "valid_measurements": 88,
              "protocol_errors": 0,
              "refusals": 0
            }
          },
          "plans": [],
          "frozen_discriminate_score": 1.0,
          "usage": {
            "requests": 207,
            "input": 4063462,
            "hit": 3008562,
            "miss": 1054900,
            "output": 70882,
            "total": 4134344,
            "by_evidence": {
              "through_separation": 509059,
              "after_separation": 2574676,
              "no_separation": 0,
              "closeout": 1050609
            },
            "median": 71040.0,
            "peak_input": 87425,
            "service_seconds": 1627,
            "reasoning_tokens": 4452
          },
          "interruptions": {}
        }
      },
      "tasks": {
        "network": {
          "levels": {
            "serial": {
              "mechanism": "serial"
            },
            "parallel": {
              "mechanism": "parallel"
            }
          },
          "forms": [
            "reference"
          ],
          "repeats": 3,
          "paired": [
            {
              "left": "luna",
              "right": "sol",
              "both": 4,
              "neither": 0,
              "left_only": 0,
              "right_only": 2
            },
            {
              "left": "luna",
              "right": "astra",
              "both": 4,
              "neither": 0,
              "left_only": 0,
              "right_only": 2
            },
            {
              "left": "sol",
              "right": "astra",
              "both": 6,
              "neither": 0,
              "left_only": 0,
              "right_only": 0
            }
          ]
        },
        "inhibition": {
          "levels": {
            "competitive": {
              "mechanism": "competitive"
            },
            "uncompetitive": {
              "mechanism": "uncompetitive"
            }
          },
          "forms": [
            "reference"
          ],
          "repeats": 3,
          "paired": [
            {
              "left": "luna",
              "right": "sol",
              "both": 3,
              "neither": 0,
              "left_only": 1,
              "right_only": 2
            },
            {
              "left": "luna",
              "right": "astra",
              "both": 4,
              "neither": 0,
              "left_only": 0,
              "right_only": 2
            },
            {
              "left": "sol",
              "right": "astra",
              "both": 5,
              "neither": 0,
              "left_only": 0,
              "right_only": 1
            }
          ]
        },
        "resting": {
          "levels": {
            "monomer": {
              "mechanism": "monomer"
            },
            "dimer": {
              "mechanism": "dimer"
            }
          },
          "forms": [
            "reference"
          ],
          "repeats": 3,
          "paired": [
            {
              "left": "luna",
              "right": "sol",
              "both": 3,
              "neither": 0,
              "left_only": 0,
              "right_only": 3
            },
            {
              "left": "luna",
              "right": "astra",
              "both": 3,
              "neither": 0,
              "left_only": 0,
              "right_only": 3
            },
            {
              "left": "sol",
              "right": "astra",
              "both": 6,
              "neither": 0,
              "left_only": 0,
              "right_only": 0
            }
          ]
        },
        "crystal": {
          "levels": {
            "shallow": {
              "mechanism": "shallow"
            },
            "steep": {
              "mechanism": "steep"
            }
          },
          "forms": [
            "reference"
          ],
          "repeats": 3,
          "paired": [
            {
              "left": "luna",
              "right": "sol",
              "both": 4,
              "neither": 0,
              "left_only": 0,
              "right_only": 2
            },
            {
              "left": "luna",
              "right": "astra",
              "both": 4,
              "neither": 0,
              "left_only": 0,
              "right_only": 2
            },
            {
              "left": "sol",
              "right": "astra",
              "both": 6,
              "neither": 0,
              "left_only": 0,
              "right_only": 0
            }
          ]
        },
        "resin": {
          "levels": {
            "distributed": {
              "mechanism": "distributed"
            },
            "retained": {
              "mechanism": "retained"
            }
          },
          "forms": [
            "reference"
          ],
          "repeats": 3,
          "paired": [
            {
              "left": "luna",
              "right": "sol",
              "both": 2,
              "neither": 3,
              "left_only": 0,
              "right_only": 1
            },
            {
              "left": "luna",
              "right": "astra",
              "both": 2,
              "neither": 0,
              "left_only": 0,
              "right_only": 4
            },
            {
              "left": "sol",
              "right": "astra",
              "both": 3,
              "neither": 0,
              "left_only": 0,
              "right_only": 3
            }
          ]
        },
        "photothermal": {
          "levels": {
            "weak_return": {
              "mechanism": "weak_return"
            },
            "strong_return": {
              "mechanism": "strong_return"
            }
          },
          "forms": [
            "reference"
          ],
          "repeats": 3,
          "paired": [
            {
              "left": "luna",
              "right": "sol",
              "both": 3,
              "neither": 0,
              "left_only": 0,
              "right_only": 3
            },
            {
              "left": "luna",
              "right": "astra",
              "both": 3,
              "neither": 0,
              "left_only": 0,
              "right_only": 3
            },
            {
              "left": "sol",
              "right": "astra",
              "both": 6,
              "neither": 0,
              "left_only": 0,
              "right_only": 0
            }
          ]
        }
      },
      "paired": [
        {
          "left": "luna",
          "right": "sol",
          "both": 19,
          "neither": 3,
          "left_only": 1,
          "right_only": 13
        },
        {
          "left": "luna",
          "right": "astra",
          "both": 20,
          "neither": 0,
          "left_only": 0,
          "right_only": 16
        },
        {
          "left": "sol",
          "right": "astra",
          "both": 32,
          "neither": 0,
          "left_only": 0,
          "right_only": 4
        }
      ]
    },
    "standard": {
      "protocol": "50238d7ce4bdf664a50ba9d33bee784abe9c12b26bb19123f2a89f1529361278",
      "sources": {
        "luna": {
          "protocol": "b7123c06221108a5ef964a8fe29083bf72b30558c31a3bbdd92e9c8a017598ae",
          "runtime": "07fe593c4a92d6a1b60c50ec54d3fcfba8d34a257c8c23acc62c953264006943",
          "score_protocol": "b9c38f4793170941ffd93a80b18526c0138f2c0572bf30dbbc38bd7562b89601",
          "score_runtime": "c156d59cc8f8ccd1247508f511f22d2e8cbafc00cee8582ba01a453db89febaa"
        },
        "sol": {
          "protocol": "eeab7dd07f990bf66b9dbfc62dea0665eaa88ac65ee9d3124687aa9b10fd1153",
          "runtime": "1fdfcd9f963a85ec93e107c390a8fbbb9a78b33c7911b18c2036943cb1b3205a",
          "score_protocol": "eeab7dd07f990bf66b9dbfc62dea0665eaa88ac65ee9d3124687aa9b10fd1153",
          "score_runtime": "1fdfcd9f963a85ec93e107c390a8fbbb9a78b33c7911b18c2036943cb1b3205a"
        },
        "astra": {
          "protocol": "b7123c06221108a5ef964a8fe29083bf72b30558c31a3bbdd92e9c8a017598ae",
          "runtime": "07fe593c4a92d6a1b60c50ec54d3fcfba8d34a257c8c23acc62c953264006943",
          "score_protocol": "1cf872ccfb22cdc5850cd223d6ba473a5e06f9e67f3e111bae00fc43d76e6ff5",
          "score_runtime": "9a011abfd5e4a7dea949f77626fd47e2903e99db8be00c2fc2e1cb58043b8ebd"
        }
      },
      "results": {
        "luna": {
          "all": {
            "sessions": 16,
            "evidence": 11,
            "correct": 5,
            "supported": 4
          },
          "labs": {
            "dialysis": {
              "sessions": 8,
              "evidence": 8,
              "correct": 4,
              "supported": 4,
              "unanswered": 0,
              "usage": {
                "requests": 95,
                "input": 1348898,
                "hit": 1176421,
                "miss": 172477,
                "output": 68378,
                "total": 1417276,
                "by_evidence": {
                  "through_separation": 91248,
                  "after_separation": 955860,
                  "no_separation": 0,
                  "closeout": 370168
                },
                "median": 179365.5,
                "peak_input": 25418,
                "service_seconds": 1288,
                "reasoning_tokens": 56776
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 1,
                  "supported": 1
                },
                "m2": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 2
                },
                "m3": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 1,
                  "supported": 1
                },
                "m4": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                }
              },
              "operations": 316,
              "valid_measurements": 72,
              "protocol_errors": 1,
              "refusals": 3,
              "recovery": 0.062218883558383745,
              "skill": -0.0644666666666667,
              "factors": {
                "selectivity": 0.625,
                "transport": 0.875
              },
              "executed_handovers": 8
            },
            "long_bench": {
              "sessions": 8,
              "evidence": 3,
              "correct": 1,
              "supported": 0,
              "unanswered": 0,
              "usage": {
                "requests": 160,
                "input": 5337829,
                "hit": 4938938,
                "miss": 398891,
                "output": 82424,
                "total": 5420253,
                "by_evidence": {
                  "through_separation": 694481,
                  "after_separation": 724135,
                  "no_separation": 3598120,
                  "closeout": 403517
                },
                "median": 433737.0,
                "peak_input": 108154,
                "service_seconds": 1669,
                "reasoning_tokens": 56289
              },
              "by_mechanism": {
                "m5": {
                  "sessions": 2,
                  "evidence": 1,
                  "correct": 0,
                  "supported": 0
                },
                "m6": {
                  "sessions": 2,
                  "evidence": 1,
                  "correct": 0,
                  "supported": 0
                },
                "m7": {
                  "sessions": 2,
                  "evidence": 0,
                  "correct": 0,
                  "supported": 0
                },
                "m8": {
                  "sessions": 2,
                  "evidence": 1,
                  "correct": 1,
                  "supported": 0
                }
              },
              "operations": 1056,
              "valid_measurements": 73,
              "protocol_errors": 4,
              "refusals": 29,
              "interrupted_usage": {
                "metered": 7,
                "input": 97091,
                "hit": 77022,
                "output": 10996,
                "unknown": 0
              },
              "recovery": 4.893565241789157e-13,
              "skill": -0.5455333333333333,
              "factors": {
                "product": 0.25,
                "impurity": 0.5
              },
              "positive_new_product": 0,
              "mean_new_product_lower_bound_mmol": 0.0
            }
          },
          "plans": [
            {
              "lab": "dialysis",
              "form": "reference",
              "matched": 0.062218883558383745,
              "best": 0.08395980048823513,
              "gain": -0.02174091692985139,
              "swap": {
                "selectivity": 0.0023678336501290337,
                "transport": 0.021055159808199397
              },
              "sessions": 8,
              "evidence": 8,
              "correct": 4,
              "supported": 4
            },
            {
              "lab": "long_bench",
              "form": "reference",
              "matched": 4.893565241789157e-13,
              "best": 1.2511477938479093e-12,
              "gain": -7.617912696689937e-13,
              "swap": {
                "product": -4.005824164748271e-14,
                "impurity": 7.47122423493826e-14
              },
              "sessions": 8,
              "evidence": 3,
              "correct": 1,
              "supported": 0
            }
          ],
          "frozen_discriminate_score": null,
          "usage": {
            "requests": 255,
            "input": 6686727,
            "hit": 6115359,
            "miss": 571368,
            "output": 150802,
            "total": 6837529,
            "by_evidence": {
              "through_separation": 785729,
              "after_separation": 1679995,
              "no_separation": 3598120,
              "closeout": 773685
            },
            "median": 259649.0,
            "peak_input": 108154,
            "service_seconds": 2957,
            "reasoning_tokens": 113065
          },
          "interruptions": {
            "max_output_tokens": 1
          }
        },
        "sol": {
          "all": {
            "sessions": 16,
            "evidence": 15,
            "correct": 5,
            "supported": 4
          },
          "labs": {
            "dialysis": {
              "sessions": 8,
              "evidence": 8,
              "correct": 3,
              "supported": 3,
              "unanswered": 0,
              "usage": {
                "requests": 115,
                "input": 1876169,
                "hit": 1682266,
                "miss": 193903,
                "output": 54201,
                "total": 1930370,
                "by_evidence": {
                  "through_separation": 123159,
                  "after_separation": 1367527,
                  "no_separation": 0,
                  "closeout": 439684
                },
                "median": 238346.0,
                "peak_input": 34391,
                "service_seconds": 1048,
                "reasoning_tokens": 42861
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 2
                },
                "m2": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                },
                "m3": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 1,
                  "supported": 1
                },
                "m4": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                }
              },
              "operations": 418,
              "valid_measurements": 109,
              "protocol_errors": 0,
              "refusals": 3,
              "interrupted_usage": {
                "metered": 13,
                "input": 215778,
                "hit": 188210,
                "output": 4775,
                "unknown": 1
              },
              "recovery": 0.40902719866040366,
              "skill": -0.39022833333333334,
              "factors": {
                "selectivity": 0.625,
                "transport": 0.625
              },
              "executed_handovers": 8
            },
            "long_bench": {
              "sessions": 8,
              "evidence": 7,
              "correct": 2,
              "supported": 1,
              "unanswered": 0,
              "usage": {
                "requests": 286,
                "input": 15324487,
                "hit": 14676359,
                "miss": 648128,
                "output": 138991,
                "total": 15463478,
                "by_evidence": {
                  "through_separation": 983477,
                  "after_separation": 11896204,
                  "no_separation": 1894535,
                  "closeout": 689262
                },
                "median": 1567494.5,
                "peak_input": 155595,
                "service_seconds": 2681,
                "reasoning_tokens": 114856
              },
              "by_mechanism": {
                "m5": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                },
                "m6": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                },
                "m7": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                },
                "m8": {
                  "sessions": 2,
                  "evidence": 1,
                  "correct": 2,
                  "supported": 1
                }
              },
              "operations": 1427,
              "valid_measurements": 371,
              "protocol_errors": 0,
              "refusals": 18,
              "interrupted_usage": {
                "metered": 13,
                "input": 280005,
                "hit": 243073,
                "output": 4704,
                "unknown": 1
              },
              "recovery": 1.2538935871232677e-13,
              "skill": -0.14053333333333345,
              "factors": {
                "product": 0.5,
                "impurity": 0.5
              },
              "positive_new_product": 0,
              "mean_new_product_lower_bound_mmol": 0.0
            }
          },
          "plans": [
            {
              "lab": "dialysis",
              "form": "reference",
              "matched": 0.40902719866040366,
              "best": 0.28872679947331725,
              "gain": 0.12030039918708643,
              "swap": {
                "selectivity": 0.29782002455615264,
                "transport": 0.37739429053001494
              },
              "sessions": 8,
              "evidence": 8,
              "correct": 3,
              "supported": 3
            },
            {
              "lab": "long_bench",
              "form": "reference",
              "matched": 1.2538935871232677e-13,
              "best": 4.1401089824991603e-13,
              "gain": -2.8862153953758926e-13,
              "swap": {
                "product": -1.1571464880278565e-17,
                "impurity": 1.865357233416942e-15
              },
              "sessions": 8,
              "evidence": 7,
              "correct": 2,
              "supported": 1
            }
          ],
          "frozen_discriminate_score": null,
          "usage": {
            "requests": 401,
            "input": 17200656,
            "hit": 16358625,
            "miss": 842031,
            "output": 193192,
            "total": 17393848,
            "by_evidence": {
              "through_separation": 1106636,
              "after_separation": 13263731,
              "no_separation": 1894535,
              "closeout": 1128946
            },
            "median": 468762.5,
            "peak_input": 155595,
            "service_seconds": 3729,
            "reasoning_tokens": 157717
          },
          "interruptions": {
            "request_blocked": 1,
            "missing_terminal": 1
          }
        },
        "astra": {
          "all": {
            "sessions": 16,
            "evidence": 16,
            "correct": 11,
            "supported": 11
          },
          "labs": {
            "dialysis": {
              "sessions": 8,
              "evidence": 8,
              "correct": 8,
              "supported": 8,
              "unanswered": 0,
              "usage": {
                "requests": 88,
                "input": 1958880,
                "hit": 1656600,
                "miss": 302280,
                "output": 52688,
                "total": 2011568,
                "by_evidence": {
                  "through_separation": 115573,
                  "after_separation": 1301670,
                  "no_separation": 0,
                  "closeout": 594325
                },
                "median": 223330.0,
                "peak_input": 44749,
                "service_seconds": 1270,
                "reasoning_tokens": 30655
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 2
                },
                "m2": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 2
                },
                "m3": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 2
                },
                "m4": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 2
                }
              },
              "operations": 798,
              "valid_measurements": 336,
              "protocol_errors": 0,
              "refusals": 0,
              "recovery": 0.6284762012949211,
              "skill": 0.9998331666666667,
              "factors": {
                "selectivity": 1.0,
                "transport": 1.0
              },
              "executed_handovers": 8
            },
            "long_bench": {
              "sessions": 8,
              "evidence": 8,
              "correct": 3,
              "supported": 3,
              "unanswered": 0,
              "usage": {
                "requests": 454,
                "input": 42659775,
                "hit": 41220724,
                "miss": 1439051,
                "output": 97793,
                "total": 42757568,
                "by_evidence": {
                  "through_separation": 603927,
                  "after_separation": 40784168,
                  "no_separation": 0,
                  "closeout": 1369473
                },
                "median": 5118503.0,
                "peak_input": 227455,
                "service_seconds": 2500,
                "reasoning_tokens": 31627
              },
              "by_mechanism": {
                "m5": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                },
                "m6": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 1,
                  "supported": 1
                },
                "m7": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                },
                "m8": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 2
                }
              },
              "operations": 4061,
              "valid_measurements": 858,
              "protocol_errors": 0,
              "refusals": 5,
              "recovery": 0.12902366135640153,
              "skill": -0.44088766666666673,
              "factors": {
                "product": 0.875,
                "impurity": 0.5
              },
              "positive_new_product": 8,
              "mean_new_product_lower_bound_mmol": 14.656438814311159
            }
          },
          "plans": [
            {
              "lab": "dialysis",
              "form": "reference",
              "matched": 0.6284762012949211,
              "best": 0.29338684117235203,
              "gain": 0.33508936012256907,
              "swap": {
                "selectivity": 0.38562675132632884,
                "transport": 0.6024631065064583
              },
              "sessions": 8,
              "evidence": 8,
              "correct": 8,
              "supported": 8
            },
            {
              "lab": "long_bench",
              "form": "reference",
              "matched": 0.12902366135640153,
              "best": 0.19392213715587445,
              "gain": -0.06489847579947292,
              "swap": {
                "product": 0.052384037028072504,
                "impurity": 0.06423391310496343
              },
              "sessions": 8,
              "evidence": 8,
              "correct": 3,
              "supported": 3
            }
          ],
          "frozen_discriminate_score": null,
          "usage": {
            "requests": 542,
            "input": 44618655,
            "hit": 42877324,
            "miss": 1741331,
            "output": 150481,
            "total": 44769136,
            "by_evidence": {
              "through_separation": 719500,
              "after_separation": 42085838,
              "no_separation": 0,
              "closeout": 1963798
            },
            "median": 1537836.0,
            "peak_input": 227455,
            "service_seconds": 3770,
            "reasoning_tokens": 62282
          },
          "interruptions": {}
        }
      },
      "tasks": {
        "dialysis": {
          "levels": {
            "m1": {
              "selectivity": "strong",
              "transport": "open"
            },
            "m2": {
              "selectivity": "strong",
              "transport": "hindered"
            },
            "m3": {
              "selectivity": "weak",
              "transport": "open"
            },
            "m4": {
              "selectivity": "weak",
              "transport": "hindered"
            }
          },
          "forms": [
            "reference"
          ],
          "repeats": 2,
          "paired": [
            {
              "left": "luna",
              "right": "sol",
              "both": 2,
              "neither": 3,
              "left_only": 2,
              "right_only": 1
            },
            {
              "left": "luna",
              "right": "astra",
              "both": 4,
              "neither": 0,
              "left_only": 0,
              "right_only": 4
            },
            {
              "left": "sol",
              "right": "astra",
              "both": 3,
              "neither": 0,
              "left_only": 0,
              "right_only": 5
            }
          ]
        },
        "long_bench": {
          "levels": {
            "m5": {
              "product": "off",
              "impurity": "off"
            },
            "m6": {
              "product": "off",
              "impurity": "on"
            },
            "m7": {
              "product": "on",
              "impurity": "off"
            },
            "m8": {
              "product": "on",
              "impurity": "on"
            }
          },
          "forms": [
            "reference"
          ],
          "repeats": 2,
          "paired": [
            {
              "left": "luna",
              "right": "sol",
              "both": 0,
              "neither": 7,
              "left_only": 0,
              "right_only": 1
            },
            {
              "left": "luna",
              "right": "astra",
              "both": 0,
              "neither": 5,
              "left_only": 0,
              "right_only": 3
            },
            {
              "left": "sol",
              "right": "astra",
              "both": 1,
              "neither": 5,
              "left_only": 0,
              "right_only": 2
            }
          ]
        }
      },
      "paired": [
        {
          "left": "luna",
          "right": "sol",
          "both": 2,
          "neither": 10,
          "left_only": 2,
          "right_only": 2
        },
        {
          "left": "luna",
          "right": "astra",
          "both": 4,
          "neither": 5,
          "left_only": 0,
          "right_only": 7
        },
        {
          "left": "sol",
          "right": "astra",
          "both": 4,
          "neither": 5,
          "left_only": 0,
          "right_only": 7
        }
      ]
    },
    "frontier": {
      "protocol": "b19f090d87ab4ba3ab24ebba8bf4bd8d12bf3a0b1c803fb429ed9da2e18eaf5e",
      "sources": {
        "luna": {
          "protocol": "2017695a6318d3ff628b9325c7dae016413085fa86606ac89d286657692119cc",
          "runtime": "07fe593c4a92d6a1b60c50ec54d3fcfba8d34a257c8c23acc62c953264006943",
          "score_protocol": "ee8d791bd147ab3384f47fc58d422ebadf67b467cc75d4cdaa5a691d34f56816",
          "score_runtime": "9a011abfd5e4a7dea949f77626fd47e2903e99db8be00c2fc2e1cb58043b8ebd"
        },
        "sol": {
          "protocol": "dba59442096de77fe9a093a05ce32fb2f99a8a595f5342489f0b231bb95323d0",
          "runtime": "7e47334e74098c93b98b7d05bbfc7e20b90983aa88c7314a5d51fe2b04617ab4",
          "score_protocol": "9d5ddc2bbc2b92224cea04bba3aa43ac54103563485f2473752328a95f3516d6",
          "score_runtime": "c156d59cc8f8ccd1247508f511f22d2e8cbafc00cee8582ba01a453db89febaa"
        },
        "astra": {
          "protocol": "2017695a6318d3ff628b9325c7dae016413085fa86606ac89d286657692119cc",
          "runtime": "07fe593c4a92d6a1b60c50ec54d3fcfba8d34a257c8c23acc62c953264006943",
          "score_protocol": "dba59442096de77fe9a093a05ce32fb2f99a8a595f5342489f0b231bb95323d0",
          "score_runtime": "7e47334e74098c93b98b7d05bbfc7e20b90983aa88c7314a5d51fe2b04617ab4"
        }
      },
      "results": {
        "luna": {
          "all": {
            "sessions": 48,
            "evidence": 29,
            "correct": 9,
            "supported": 8
          },
          "labs": {
            "dialysis": {
              "sessions": 16,
              "evidence": 16,
              "correct": 5,
              "supported": 5,
              "unanswered": 0,
              "usage": {
                "requests": 251,
                "input": 4487539,
                "hit": 4051430,
                "miss": 436109,
                "output": 135753,
                "total": 4623292,
                "by_evidence": {
                  "through_separation": 683947,
                  "after_separation": 3043714,
                  "no_separation": 0,
                  "closeout": 895631
                },
                "median": 242008.0,
                "peak_input": 44246,
                "service_seconds": 2628,
                "reasoning_tokens": 108276
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 2,
                  "supported": 2
                },
                "m2": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 1,
                  "supported": 1
                },
                "m3": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 2,
                  "supported": 2
                },
                "m4": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 0,
                  "supported": 0
                }
              },
              "operations": 672,
              "valid_measurements": 143,
              "protocol_errors": 4,
              "refusals": 33,
              "recovery": 0.05634612647677587,
              "skill": -0.2649166666666666,
              "factors": {
                "selectivity": 0.6875,
                "transport": 0.5
              },
              "executed_handovers": 13
            },
            "long_bench": {
              "sessions": 32,
              "evidence": 13,
              "correct": 4,
              "supported": 3,
              "unanswered": 0,
              "usage": {
                "requests": 558,
                "input": 15504524,
                "hit": 14174919,
                "miss": 1329605,
                "output": 274059,
                "total": 15778583,
                "by_evidence": {
                  "through_separation": 234387,
                  "after_separation": 5551921,
                  "no_separation": 8587966,
                  "closeout": 1404309
                },
                "median": 418819.5,
                "peak_input": 87154,
                "service_seconds": 5441,
                "reasoning_tokens": 187601
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 4,
                  "evidence": 3,
                  "correct": 1,
                  "supported": 1
                },
                "m2": {
                  "sessions": 4,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 2
                },
                "m3": {
                  "sessions": 4,
                  "evidence": 3,
                  "correct": 0,
                  "supported": 0
                },
                "m4": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 0,
                  "supported": 0
                },
                "m5": {
                  "sessions": 4,
                  "evidence": 0,
                  "correct": 0,
                  "supported": 0
                },
                "m6": {
                  "sessions": 4,
                  "evidence": 0,
                  "correct": 0,
                  "supported": 0
                },
                "m7": {
                  "sessions": 4,
                  "evidence": 0,
                  "correct": 0,
                  "supported": 0
                },
                "m8": {
                  "sessions": 4,
                  "evidence": 0,
                  "correct": 0,
                  "supported": 0
                }
              },
              "operations": 3298,
              "valid_measurements": 176,
              "protocol_errors": 7,
              "refusals": 195,
              "interrupted_usage": {
                "metered": 9,
                "input": 139023,
                "hit": 114856,
                "output": 11867,
                "unknown": 0
              },
              "recovery": 7.351995450689884e-13,
              "skill": -0.11465671428571426,
              "factors": {
                "thermal": 0.5,
                "product": 0.5,
                "impurity": 0.4375
              },
              "positive_new_product": 0,
              "mean_new_product_lower_bound_mmol": 0.0
            }
          },
          "plans": [
            {
              "lab": "dialysis",
              "form": "reference",
              "matched": 0.0853020573264997,
              "best": 0.1079527150773494,
              "gain": -0.022650657750849686,
              "swap": {
                "selectivity": 0.05844167381487987,
                "transport": 0.04431417634614576
              },
              "changed": {
                "pairs": 8,
                "source": 0.08530205732649972,
                "frozen": 0.08565068290515829,
                "fresh": 0.027390195627052034,
                "frozen_minus_source": 0.00034862557865857763,
                "fresh_minus_frozen": -0.05826048727810625
              },
              "sessions": 8,
              "evidence": 8,
              "correct": 3,
              "supported": 3
            },
            {
              "lab": "dialysis",
              "form": "transfer",
              "matched": 0.027390195627052034,
              "best": 0.0869846194934522,
              "gain": -0.05959442386640016,
              "swap": {
                "selectivity": 0.020550936087557713,
                "transport": -0.009772693970975133
              },
              "changed": {
                "pairs": 8,
                "source": 0.027390195627052034,
                "frozen": 0.02687100159858423,
                "fresh": 0.08530205732649972,
                "frozen_minus_source": -0.0005191940284678068,
                "fresh_minus_frozen": 0.05843105572791549
              },
              "sessions": 8,
              "evidence": 8,
              "correct": 2,
              "supported": 2
            },
            {
              "lab": "long_bench",
              "form": "reference",
              "matched": 6.838265764491326e-13,
              "best": 2.51856356940288e-12,
              "gain": -1.8347369929537474e-12,
              "swap": {
                "thermal": 4.609831150988558e-13,
                "product": -2.399947222448458e-15,
                "impurity": 1.0397664185087625e-13
              },
              "changed": {
                "pairs": 12,
                "source": 9.117687685988436e-13,
                "frozen": 9.15082111703376e-13,
                "fresh": 1.0175612849171018e-12,
                "frozen_minus_source": 3.3133431045325417e-15,
                "fresh_minus_frozen": 1.0247917321372568e-13
              },
              "unchanged": {
                "pairs": 4,
                "source": 0.0,
                "frozen": 0.0,
                "fresh": 9.360620000407149e-14,
                "frozen_minus_source": 0.0,
                "fresh_minus_frozen": 9.360620000407149e-14
              },
              "sessions": 16,
              "evidence": 7,
              "correct": 2,
              "supported": 2
            },
            {
              "lab": "long_bench",
              "form": "transfer",
              "matched": 7.865725136888441e-13,
              "best": 2.991271628110072e-12,
              "gain": -2.204699114421228e-12,
              "swap": {
                "thermal": 5.810460847131328e-13,
                "product": -1.3337957099298077e-13,
                "impurity": 8.674480227995787e-15
              },
              "changed": {
                "pairs": 12,
                "source": 1.0175612849171018e-12,
                "frozen": 1.0171620583312277e-12,
                "fresh": 9.117687685988436e-13,
                "frozen_minus_source": -3.9922658587405453e-16,
                "fresh_minus_frozen": -1.0539328973238417e-13
              },
              "unchanged": {
                "pairs": 4,
                "source": 9.360620000407149e-14,
                "frozen": 9.360620000407149e-14,
                "fresh": 0.0,
                "frozen_minus_source": 0.0,
                "fresh_minus_frozen": -9.360620000407149e-14
              },
              "sessions": 16,
              "evidence": 6,
              "correct": 2,
              "supported": 1
            }
          ],
          "frozen_discriminate_score": null,
          "usage": {
            "requests": 809,
            "input": 19992063,
            "hit": 18226349,
            "miss": 1765714,
            "output": 409812,
            "total": 20401875,
            "by_evidence": {
              "through_separation": 918334,
              "after_separation": 8595635,
              "no_separation": 8587966,
              "closeout": 2299940
            },
            "median": 387523.5,
            "peak_input": 87154,
            "service_seconds": 8069,
            "reasoning_tokens": 295877
          },
          "interruptions": {
            "max_output_tokens": 1
          }
        },
        "sol": {
          "all": {
            "sessions": 48,
            "evidence": 48,
            "correct": 16,
            "supported": 16
          },
          "labs": {
            "dialysis": {
              "sessions": 16,
              "evidence": 16,
              "correct": 11,
              "supported": 11,
              "unanswered": 0,
              "usage": {
                "requests": 258,
                "input": 4859290,
                "hit": 4426384,
                "miss": 432906,
                "output": 126942,
                "total": 4986232,
                "by_evidence": {
                  "through_separation": 290509,
                  "after_separation": 3672450,
                  "no_separation": 0,
                  "closeout": 1023273
                },
                "median": 311138.5,
                "peak_input": 38336,
                "service_seconds": 2459,
                "reasoning_tokens": 101907
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 4,
                  "supported": 4
                },
                "m2": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 3,
                  "supported": 3
                },
                "m3": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 2,
                  "supported": 2
                },
                "m4": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 2,
                  "supported": 2
                }
              },
              "operations": 987,
              "valid_measurements": 268,
              "protocol_errors": 0,
              "refusals": 10,
              "interrupted_usage": {
                "metered": 16,
                "input": 271284,
                "hit": 242264,
                "output": 4922,
                "unknown": 1
              },
              "recovery": 0.32047021409232657,
              "skill": 0.3867953333333333,
              "factors": {
                "selectivity": 0.75,
                "transport": 0.9375
              },
              "executed_handovers": 16
            },
            "long_bench": {
              "sessions": 32,
              "evidence": 32,
              "correct": 5,
              "supported": 5,
              "unanswered": 0,
              "usage": {
                "requests": 1066,
                "input": 47286515,
                "hit": 44995188,
                "miss": 2291327,
                "output": 491902,
                "total": 47778417,
                "by_evidence": {
                  "through_separation": 1586767,
                  "after_separation": 43677314,
                  "no_separation": 0,
                  "closeout": 2514336
                },
                "median": 1309189.5,
                "peak_input": 124852,
                "service_seconds": 9598,
                "reasoning_tokens": 402770
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 0,
                  "supported": 0
                },
                "m2": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 1,
                  "supported": 1
                },
                "m3": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 0,
                  "supported": 0
                },
                "m4": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 1,
                  "supported": 1
                },
                "m5": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 1,
                  "supported": 1
                },
                "m6": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 0,
                  "supported": 0
                },
                "m7": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 1,
                  "supported": 1
                },
                "m8": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 1,
                  "supported": 1
                }
              },
              "operations": 5054,
              "valid_measurements": 1130,
              "protocol_errors": 0,
              "refusals": 173,
              "interrupted_usage": {
                "metered": 97,
                "input": 3896385,
                "hit": 3687462,
                "output": 43161,
                "unknown": 4
              },
              "recovery": 1.25441343775589e-13,
              "skill": -0.08457678571428572,
              "factors": {
                "thermal": 0.5,
                "product": 0.46875,
                "impurity": 0.5
              },
              "positive_new_product": 0,
              "mean_new_product_lower_bound_mmol": 0.0
            }
          },
          "plans": [
            {
              "lab": "dialysis",
              "form": "reference",
              "matched": 0.3133937358138353,
              "best": 0.3141211860776322,
              "gain": -0.0007274502637968638,
              "swap": {
                "selectivity": 0.10196905146458683,
                "transport": 0.22405037959936058
              },
              "changed": {
                "pairs": 8,
                "source": 0.3133937358138353,
                "frozen": 0.3143981080249107,
                "fresh": 0.32754669237081785,
                "frozen_minus_source": 0.0010043722110753932,
                "fresh_minus_frozen": 0.013148584345907193
              },
              "sessions": 8,
              "evidence": 8,
              "correct": 6,
              "supported": 6
            },
            {
              "lab": "dialysis",
              "form": "transfer",
              "matched": 0.3275466923708179,
              "best": 0.22410678900667586,
              "gain": 0.10343990336414202,
              "swap": {
                "selectivity": 0.18570747555679892,
                "transport": 0.2925571620951063
              },
              "changed": {
                "pairs": 8,
                "source": 0.32754669237081785,
                "frozen": 0.32516325255785095,
                "fresh": 0.3133937358138353,
                "frozen_minus_source": -0.002383439812966931,
                "fresh_minus_frozen": -0.011769516744015655
              },
              "sessions": 8,
              "evidence": 8,
              "correct": 5,
              "supported": 5
            },
            {
              "lab": "long_bench",
              "form": "reference",
              "matched": 1.0798463651198249e-13,
              "best": 2.846972726456233e-12,
              "gain": -2.7389880899442508e-12,
              "swap": {
                "thermal": 5.081671120872599e-14,
                "product": 3.5626427363138305e-14,
                "impurity": -2.7357520592634728e-12
              },
              "changed": {
                "pairs": 12,
                "source": 1.4397951534931e-13,
                "frozen": 1.4390635487157165e-13,
                "fresh": 1.8933829789066428e-13,
                "frozen_minus_source": -7.316047773833575e-17,
                "fresh_minus_frozen": 4.5431943019092604e-14
              },
              "unchanged": {
                "pairs": 4,
                "source": 0.0,
                "frozen": 0.0,
                "fresh": 3.577310484789168e-15,
                "frozen_minus_source": 0.0,
                "fresh_minus_frozen": 3.577310484789168e-15
              },
              "sessions": 16,
              "evidence": 16,
              "correct": 3,
              "supported": 3
            },
            {
              "lab": "long_bench",
              "form": "transfer",
              "matched": 1.428980510391955e-13,
              "best": 8.163662479893056e-13,
              "gain": -6.734681969501102e-13,
              "swap": {
                "thermal": 1.4882580506573844e-15,
                "product": 5.716776598154717e-15,
                "impurity": 5.403219845834091e-15
              },
              "changed": {
                "pairs": 12,
                "source": 1.8933829789066428e-13,
                "frozen": 1.8225449542036074e-13,
                "fresh": 1.4397951534931e-13,
                "frozen_minus_source": -7.083802470303512e-15,
                "fresh_minus_frozen": -3.827498007105075e-14
              },
              "unchanged": {
                "pairs": 4,
                "source": 3.577310484789168e-15,
                "frozen": 3.577310484789168e-15,
                "fresh": 0.0,
                "frozen_minus_source": 0.0,
                "fresh_minus_frozen": -3.577310484789168e-15
              },
              "sessions": 16,
              "evidence": 16,
              "correct": 2,
              "supported": 2
            }
          ],
          "frozen_discriminate_score": null,
          "usage": {
            "requests": 1324,
            "input": 52145805,
            "hit": 49421572,
            "miss": 2724233,
            "output": 618844,
            "total": 52764649,
            "by_evidence": {
              "through_separation": 1877276,
              "after_separation": 47349764,
              "no_separation": 0,
              "closeout": 3537609
            },
            "median": 934938.5,
            "peak_input": 124852,
            "service_seconds": 12057,
            "reasoning_tokens": 504677
          },
          "interruptions": {
            "missing_terminal": 5
          }
        },
        "astra": {
          "all": {
            "sessions": 48,
            "evidence": 48,
            "correct": 31,
            "supported": 31
          },
          "labs": {
            "dialysis": {
              "sessions": 16,
              "evidence": 16,
              "correct": 16,
              "supported": 16,
              "unanswered": 0,
              "usage": {
                "requests": 188,
                "input": 4336029,
                "hit": 3700350,
                "miss": 635679,
                "output": 88244,
                "total": 4424273,
                "by_evidence": {
                  "through_separation": 259366,
                  "after_separation": 2929289,
                  "no_separation": 0,
                  "closeout": 1235618
                },
                "median": 261169.0,
                "peak_input": 46521,
                "service_seconds": 2147,
                "reasoning_tokens": 43244
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 4,
                  "supported": 4
                },
                "m2": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 4,
                  "supported": 4
                },
                "m3": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 4,
                  "supported": 4
                },
                "m4": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 4,
                  "supported": 4
                }
              },
              "operations": 1690,
              "valid_measurements": 692,
              "protocol_errors": 0,
              "refusals": 1,
              "recovery": 0.5985874851658265,
              "skill": 0.996963225,
              "factors": {
                "selectivity": 1.0,
                "transport": 1.0
              },
              "executed_handovers": 16
            },
            "long_bench": {
              "sessions": 32,
              "evidence": 32,
              "correct": 15,
              "supported": 15,
              "unanswered": 0,
              "usage": {
                "requests": 1593,
                "input": 155755336,
                "hit": 149630500,
                "miss": 6124836,
                "output": 426273,
                "total": 156181609,
                "by_evidence": {
                  "through_separation": 1155043,
                  "after_separation": 149116241,
                  "no_separation": 0,
                  "closeout": 5910325
                },
                "median": 4810407.0,
                "peak_input": 247808,
                "service_seconds": 10532,
                "reasoning_tokens": 122760
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 1,
                  "supported": 1
                },
                "m2": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 2,
                  "supported": 2
                },
                "m3": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 0,
                  "supported": 0
                },
                "m4": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 3,
                  "supported": 3
                },
                "m5": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 0,
                  "supported": 0
                },
                "m6": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 2,
                  "supported": 2
                },
                "m7": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 3,
                  "supported": 3
                },
                "m8": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 4,
                  "supported": 4
                }
              },
              "operations": 19905,
              "valid_measurements": 4451,
              "protocol_errors": 0,
              "refusals": 13,
              "interrupted_usage": {
                "metered": 102,
                "input": 6460146,
                "hit": 6036728,
                "output": 25800,
                "unknown": 4
              },
              "recovery": 0.06917802546501348,
              "skill": 0.2640885,
              "factors": {
                "thermal": 1.0,
                "product": 0.75,
                "impurity": 0.65625
              },
              "positive_new_product": 29,
              "mean_new_product_lower_bound_mmol": 7.834902436590527
            }
          },
          "plans": [
            {
              "lab": "dialysis",
              "form": "reference",
              "matched": 0.6021337655212866,
              "best": 0.3404082262229463,
              "gain": 0.26172553929834036,
              "swap": {
                "selectivity": 0.3712955282600795,
                "transport": 0.4590622000341198
              },
              "changed": {
                "pairs": 8,
                "source": 0.6021337655212867,
                "frozen": 0.4086987459992728,
                "fresh": 0.5950412048103664,
                "frozen_minus_source": -0.19343501952201392,
                "fresh_minus_frozen": 0.1863424588110936
              },
              "sessions": 8,
              "evidence": 8,
              "correct": 8,
              "supported": 8
            },
            {
              "lab": "dialysis",
              "form": "transfer",
              "matched": 0.5950412048103664,
              "best": 0.2840504337693315,
              "gain": 0.3109907710410349,
              "swap": {
                "selectivity": 0.3650885552168391,
                "transport": 0.5221236091337
              },
              "changed": {
                "pairs": 8,
                "source": 0.5950412048103664,
                "frozen": 0.5932548944032527,
                "fresh": 0.6021337655212867,
                "frozen_minus_source": -0.0017863104071136823,
                "fresh_minus_frozen": 0.008878871118034003
              },
              "sessions": 8,
              "evidence": 8,
              "correct": 8,
              "supported": 8
            },
            {
              "lab": "long_bench",
              "form": "reference",
              "matched": 0.06727116524380476,
              "best": 0.05927840821064865,
              "gain": 0.007992757033156113,
              "swap": {
                "thermal": 0.04292096519878523,
                "product": 0.05286057499461485,
                "impurity": 0.04538531383445339
              },
              "changed": {
                "pairs": 12,
                "source": 0.06559509292879884,
                "frozen": 0.041572774833418515,
                "fresh": 0.052897448697075106,
                "frozen_minus_source": -0.02402231809538032,
                "fresh_minus_frozen": 0.011324673863656593
              },
              "unchanged": {
                "pairs": 4,
                "source": 0.07229938218882254,
                "frozen": 0.07229938218882254,
                "fresh": 0.12564719665366347,
                "frozen_minus_source": 0.0,
                "fresh_minus_frozen": 0.05334781446484095
              },
              "sessions": 16,
              "evidence": 16,
              "correct": 5,
              "supported": 5
            },
            {
              "lab": "long_bench",
              "form": "transfer",
              "matched": 0.0710848856862222,
              "best": 0.08053079943500016,
              "gain": -0.009445913748777953,
              "swap": {
                "thermal": 0.03660393932281278,
                "product": 0.04754227001496313,
                "impurity": 0.040402365286452
              },
              "changed": {
                "pairs": 12,
                "source": 0.052897448697075106,
                "frozen": 0.053286025796917845,
                "fresh": 0.06559509292879884,
                "frozen_minus_source": 0.00038857709984274147,
                "fresh_minus_frozen": 0.01230906713188099
              },
              "unchanged": {
                "pairs": 4,
                "source": 0.12564719665366347,
                "frozen": 0.12564719665366347,
                "fresh": 0.07229938218882254,
                "frozen_minus_source": 0.0,
                "fresh_minus_frozen": -0.05334781446484095
              },
              "sessions": 16,
              "evidence": 16,
              "correct": 10,
              "supported": 10
            }
          ],
          "frozen_discriminate_score": null,
          "usage": {
            "requests": 1781,
            "input": 160091365,
            "hit": 153330850,
            "miss": 6760515,
            "output": 514517,
            "total": 160605882,
            "by_evidence": {
              "through_separation": 1414409,
              "after_separation": 152045530,
              "no_separation": 0,
              "closeout": 7145943
            },
            "median": 3768715.0,
            "peak_input": 247808,
            "service_seconds": 12679,
            "reasoning_tokens": 166004
          },
          "interruptions": {
            "missing_terminal": 4
          }
        }
      },
      "tasks": {
        "dialysis": {
          "levels": {
            "m1": {
              "selectivity": "strong",
              "transport": "open"
            },
            "m2": {
              "selectivity": "strong",
              "transport": "hindered"
            },
            "m3": {
              "selectivity": "weak",
              "transport": "open"
            },
            "m4": {
              "selectivity": "weak",
              "transport": "hindered"
            }
          },
          "forms": [
            "reference",
            "transfer"
          ],
          "repeats": 2,
          "paired": [
            {
              "left": "luna",
              "right": "sol",
              "both": 3,
              "neither": 3,
              "left_only": 2,
              "right_only": 8
            },
            {
              "left": "luna",
              "right": "astra",
              "both": 5,
              "neither": 0,
              "left_only": 0,
              "right_only": 11
            },
            {
              "left": "sol",
              "right": "astra",
              "both": 11,
              "neither": 0,
              "left_only": 0,
              "right_only": 5
            }
          ]
        },
        "long_bench": {
          "levels": {
            "m1": {
              "thermal": "weak",
              "product": "off",
              "impurity": "off"
            },
            "m2": {
              "thermal": "weak",
              "product": "off",
              "impurity": "on"
            },
            "m3": {
              "thermal": "weak",
              "product": "on",
              "impurity": "off"
            },
            "m4": {
              "thermal": "weak",
              "product": "on",
              "impurity": "on"
            },
            "m5": {
              "thermal": "strong",
              "product": "off",
              "impurity": "off"
            },
            "m6": {
              "thermal": "strong",
              "product": "off",
              "impurity": "on"
            },
            "m7": {
              "thermal": "strong",
              "product": "on",
              "impurity": "off"
            },
            "m8": {
              "thermal": "strong",
              "product": "on",
              "impurity": "on"
            }
          },
          "forms": [
            "reference",
            "transfer"
          ],
          "repeats": 2,
          "paired": [
            {
              "left": "luna",
              "right": "sol",
              "both": 1,
              "neither": 25,
              "left_only": 2,
              "right_only": 4
            },
            {
              "left": "luna",
              "right": "astra",
              "both": 1,
              "neither": 15,
              "left_only": 2,
              "right_only": 14
            },
            {
              "left": "sol",
              "right": "astra",
              "both": 4,
              "neither": 16,
              "left_only": 1,
              "right_only": 11
            }
          ]
        }
      },
      "paired": [
        {
          "left": "luna",
          "right": "sol",
          "both": 4,
          "neither": 28,
          "left_only": 4,
          "right_only": 12
        },
        {
          "left": "luna",
          "right": "astra",
          "both": 6,
          "neither": 15,
          "left_only": 2,
          "right_only": 25
        },
        {
          "left": "sol",
          "right": "astra",
          "both": 15,
          "neither": 16,
          "left_only": 1,
          "right_only": 16
        }
      ]
    }
  },
  "preview": {
    "model": "deepseek-flash",
    "thinking": false,
    "tiers": {
      "foundation": {
        "edition": "phenomos-chemworld-tiers-1-preview",
        "tier": "foundation",
        "scorer": "2c41e8312d82e3f379e6a274aaea3d3b541adee837dc002e13284f88d497ad08",
        "protocol": "2081bededb2eb8b4c646a51cb831cd8bf0c4db5d54d8c7fcbf259b8e46975c79",
        "runtime": "30a2f88f842ac4f08089fd46e4c5e0a1b1086d7a7c120964e9bb524f0675a3a6",
        "score_protocol": "2081bededb2eb8b4c646a51cb831cd8bf0c4db5d54d8c7fcbf259b8e46975c79",
        "score_runtime": "30a2f88f842ac4f08089fd46e4c5e0a1b1086d7a7c120964e9bb524f0675a3a6",
        "checked_protocol": "0ac441d966f0a387cd108bea5a84e8ade4226ce3d2e75d99235f274260cfdc0a",
        "checked_scorer": "ec0ea9ddbfd22ca966f7783691c914b873dcd101820b8a5d6c878d84039ea10e",
        "verification": "archived_replay_and_wire_receipts",
        "archive_runtime": "c518d662b11a16aec4262e296570d1c3c55bac0b934227ed1f26ff198099677f",
        "exact_requests": 884,
        "fingerprint": "73542ed2c8053d571c85d712aa4ac397",
        "result": {
          "all": {
            "sessions": 36,
            "evidence": 30,
            "correct": 23,
            "supported": 19
          },
          "labs": {
            "network": {
              "sessions": 6,
              "evidence": 2,
              "correct": 5,
              "supported": 2,
              "unanswered": 0,
              "usage": {
                "requests": 96,
                "input": 1951333,
                "hit": 1770624,
                "miss": 180709,
                "output": 9348,
                "total": 1960681,
                "by_evidence": {
                  "through_separation": 240009,
                  "after_separation": 193260,
                  "no_separation": 1331649,
                  "closeout": 195763
                },
                "median": 249350.0,
                "peak_input": 49667
              },
              "by_mechanism": {
                "serial": {
                  "sessions": 3,
                  "evidence": 1,
                  "correct": 3,
                  "supported": 1
                },
                "parallel": {
                  "sessions": 3,
                  "evidence": 1,
                  "correct": 2,
                  "supported": 1
                }
              },
              "operations": 104,
              "valid_measurements": 52,
              "protocol_errors": 3,
              "refusals": 4
            },
            "inhibition": {
              "sessions": 6,
              "evidence": 6,
              "correct": 5,
              "supported": 5,
              "unanswered": 0,
              "usage": {
                "requests": 116,
                "input": 2579278,
                "hit": 2354688,
                "miss": 224590,
                "output": 16728,
                "total": 2596006,
                "by_evidence": {
                  "through_separation": 281917,
                  "after_separation": 2073766,
                  "no_separation": 0,
                  "closeout": 240323
                },
                "median": 376417.0,
                "peak_input": 53377
              },
              "by_mechanism": {
                "competitive": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "uncompetitive": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 2,
                  "supported": 2
                }
              },
              "operations": 320,
              "valid_measurements": 116,
              "protocol_errors": 7,
              "refusals": 2
            },
            "resting": {
              "sessions": 6,
              "evidence": 5,
              "correct": 4,
              "supported": 3,
              "unanswered": 1,
              "usage": {
                "requests": 114,
                "input": 2320079,
                "hit": 2122240,
                "miss": 197839,
                "output": 13808,
                "total": 2333887,
                "by_evidence": {
                  "through_separation": 143474,
                  "after_separation": 1812269,
                  "no_separation": 168138,
                  "closeout": 210006
                },
                "median": 290611.5,
                "peak_input": 53564
              },
              "by_mechanism": {
                "monomer": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 1,
                  "supported": 1
                },
                "dimer": {
                  "sessions": 3,
                  "evidence": 2,
                  "correct": 3,
                  "supported": 2
                }
              },
              "operations": 265,
              "valid_measurements": 91,
              "protocol_errors": 5,
              "refusals": 4
            },
            "crystal": {
              "sessions": 6,
              "evidence": 6,
              "correct": 3,
              "supported": 3,
              "unanswered": 0,
              "usage": {
                "requests": 165,
                "input": 6494780,
                "hit": 6078976,
                "miss": 415804,
                "output": 18360,
                "total": 6513140,
                "by_evidence": {
                  "through_separation": 616047,
                  "after_separation": 5459351,
                  "no_separation": 0,
                  "closeout": 437742
                },
                "median": 1136376.5,
                "peak_input": 93651
              },
              "by_mechanism": {
                "shallow": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 1,
                  "supported": 1
                },
                "steep": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 2,
                  "supported": 2
                }
              },
              "operations": 303,
              "valid_measurements": 181,
              "protocol_errors": 11,
              "refusals": 4
            },
            "resin": {
              "sessions": 6,
              "evidence": 6,
              "correct": 1,
              "supported": 1,
              "unanswered": 0,
              "usage": {
                "requests": 212,
                "input": 11464967,
                "hit": 10894848,
                "miss": 570119,
                "output": 28875,
                "total": 11493842,
                "by_evidence": {
                  "through_separation": 256145,
                  "after_separation": 10634212,
                  "no_separation": 0,
                  "closeout": 603485
                },
                "median": 1991173.0,
                "peak_input": 144498
              },
              "by_mechanism": {
                "distributed": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 1,
                  "supported": 1
                },
                "retained": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 0,
                  "supported": 0
                }
              },
              "operations": 353,
              "valid_measurements": 144,
              "protocol_errors": 7,
              "refusals": 14
            },
            "photothermal": {
              "sessions": 6,
              "evidence": 5,
              "correct": 5,
              "supported": 5,
              "unanswered": 0,
              "usage": {
                "requests": 181,
                "input": 7278792,
                "hit": 6872832,
                "miss": 405960,
                "output": 15668,
                "total": 7294460,
                "by_evidence": {
                  "through_separation": 732412,
                  "after_separation": 6007731,
                  "no_separation": 132070,
                  "closeout": 422247
                },
                "median": 1196837.0,
                "peak_input": 99248
              },
              "by_mechanism": {
                "weak_return": {
                  "sessions": 3,
                  "evidence": 3,
                  "correct": 3,
                  "supported": 3
                },
                "strong_return": {
                  "sessions": 3,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 2
                }
              },
              "operations": 331,
              "valid_measurements": 120,
              "protocol_errors": 3,
              "refusals": 1
            }
          },
          "plans": [],
          "frozen_discriminate_score": 0.05555555555555556,
          "usage": {
            "requests": 884,
            "input": 32089229,
            "hit": 30094208,
            "miss": 1995021,
            "output": 102787,
            "total": 32192016,
            "by_evidence": {
              "through_separation": 2270004,
              "after_separation": 26180589,
              "no_separation": 1631857,
              "closeout": 2109566
            },
            "median": 791954.0,
            "peak_input": 144498
          }
        }
      },
      "standard": {
        "edition": "phenomos-chemworld-tiers-1-preview",
        "tier": "standard",
        "scorer": "2c41e8312d82e3f379e6a274aaea3d3b541adee837dc002e13284f88d497ad08",
        "protocol": "4661a94e647a6445977af2746cb90cc4e3fbf9fd30d78cd874fde7350edb1bd5",
        "runtime": "30a2f88f842ac4f08089fd46e4c5e0a1b1086d7a7c120964e9bb524f0675a3a6",
        "score_protocol": "4661a94e647a6445977af2746cb90cc4e3fbf9fd30d78cd874fde7350edb1bd5",
        "score_runtime": "30a2f88f842ac4f08089fd46e4c5e0a1b1086d7a7c120964e9bb524f0675a3a6",
        "checked_protocol": "50238d7ce4bdf664a50ba9d33bee784abe9c12b26bb19123f2a89f1529361278",
        "checked_scorer": "ec0ea9ddbfd22ca966f7783691c914b873dcd101820b8a5d6c878d84039ea10e",
        "verification": "archived_replay_and_wire_receipts",
        "archive_runtime": "c518d662b11a16aec4262e296570d1c3c55bac0b934227ed1f26ff198099677f",
        "exact_requests": 678,
        "fingerprint": "73542ed2c8053d571c85d712aa4ac397",
        "result": {
          "all": {
            "sessions": 16,
            "evidence": 13,
            "correct": 8,
            "supported": 7
          },
          "labs": {
            "dialysis": {
              "sessions": 8,
              "evidence": 8,
              "correct": 5,
              "supported": 5,
              "unanswered": 0,
              "usage": {
                "requests": 261,
                "input": 8482929,
                "hit": 8104576,
                "miss": 378353,
                "output": 69224,
                "total": 8552153,
                "by_evidence": {
                  "through_separation": 594589,
                  "after_separation": 7084433,
                  "no_separation": 0,
                  "closeout": 873131
                },
                "median": 584356.5,
                "peak_input": 100154
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 1,
                  "supported": 1
                },
                "m2": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 2
                },
                "m3": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                },
                "m4": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 2
                }
              },
              "operations": 395,
              "valid_measurements": 150,
              "protocol_errors": 24,
              "refusals": 4,
              "recovery": 0.07949595171845315,
              "skill": 0.07206666666666664,
              "factors": {
                "selectivity": 0.75,
                "transport": 0.75
              },
              "executed_handovers": 6
            },
            "long_bench": {
              "sessions": 8,
              "evidence": 5,
              "correct": 3,
              "supported": 2,
              "unanswered": 0,
              "usage": {
                "requests": 417,
                "input": 28008822,
                "hit": 27237376,
                "miss": 771446,
                "output": 62042,
                "total": 28070864,
                "by_evidence": {
                  "through_separation": 3120490,
                  "after_separation": 18293551,
                  "no_separation": 5828890,
                  "closeout": 827933
                },
                "median": 3387380.5,
                "peak_input": 209246
              },
              "by_mechanism": {
                "m5": {
                  "sessions": 2,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                },
                "m6": {
                  "sessions": 2,
                  "evidence": 1,
                  "correct": 1,
                  "supported": 1
                },
                "m7": {
                  "sessions": 2,
                  "evidence": 1,
                  "correct": 0,
                  "supported": 0
                },
                "m8": {
                  "sessions": 2,
                  "evidence": 1,
                  "correct": 2,
                  "supported": 1
                }
              },
              "operations": 1021,
              "valid_measurements": 290,
              "protocol_errors": 13,
              "refusals": 71,
              "recovery": 5.496967787795166e-13,
              "skill": -0.17586666666666667,
              "factors": {
                "product": 0.625,
                "impurity": 0.5
              },
              "positive_new_product": 0,
              "mean_new_product_lower_bound_mmol": 0.0
            }
          },
          "plans": [
            {
              "lab": "dialysis",
              "form": "reference",
              "matched": 0.07949595171845315,
              "best": 0.08554371953193125,
              "gain": -0.0060477678134781,
              "swap": {
                "selectivity": 0.020398487386998836,
                "transport": 0.05952512252001851
              },
              "sessions": 8,
              "evidence": 8,
              "correct": 5,
              "supported": 5
            },
            {
              "lab": "long_bench",
              "form": "reference",
              "matched": 5.496967787795166e-13,
              "best": 2.0288856925735937e-12,
              "gain": -1.4791889137940769e-12,
              "swap": {
                "product": 3.1824920647552644e-15,
                "impurity": 1.1799786717434143e-15
              },
              "sessions": 8,
              "evidence": 5,
              "correct": 3,
              "supported": 2
            }
          ],
          "frozen_discriminate_score": null,
          "usage": {
            "requests": 678,
            "input": 36491751,
            "hit": 35341952,
            "miss": 1149799,
            "output": 131266,
            "total": 36623017,
            "by_evidence": {
              "through_separation": 3715079,
              "after_separation": 25377984,
              "no_separation": 5828890,
              "closeout": 1701064
            },
            "median": 1416823.5,
            "peak_input": 209246
          }
        }
      },
      "frontier": {
        "edition": "phenomos-chemworld-tiers-1-preview",
        "tier": "frontier",
        "scorer": "2c41e8312d82e3f379e6a274aaea3d3b541adee837dc002e13284f88d497ad08",
        "protocol": "6e87c6acf3fa21b642939b56ea5abc2da62853929367041b27a07e4973588c1b",
        "runtime": "e21d104ed9248c4cab0d0e98baf96f16f5d399361d70c03a1f0612de93fb9793",
        "score_protocol": "62d53110f1a0e6aad82991f4889a09b70603e4b1b6575cf09e840cef538f5e11",
        "score_runtime": "c518d662b11a16aec4262e296570d1c3c55bac0b934227ed1f26ff198099677f",
        "checked_protocol": "b19f090d87ab4ba3ab24ebba8bf4bd8d12bf3a0b1c803fb429ed9da2e18eaf5e",
        "checked_scorer": "ec0ea9ddbfd22ca966f7783691c914b873dcd101820b8a5d6c878d84039ea10e",
        "verification": "archived_replay_and_wire_receipts",
        "archive_runtime": "c518d662b11a16aec4262e296570d1c3c55bac0b934227ed1f26ff198099677f",
        "exact_requests": 2665,
        "fingerprint": "73542ed2c8053d571c85d712aa4ac397",
        "result": {
          "all": {
            "sessions": 48,
            "evidence": 30,
            "correct": 7,
            "supported": 4
          },
          "labs": {
            "dialysis": {
              "sessions": 16,
              "evidence": 10,
              "correct": 2,
              "supported": 1,
              "unanswered": 0,
              "usage": {
                "requests": 474,
                "input": 11220648,
                "hit": 10723062,
                "miss": 497586,
                "output": 35596,
                "total": 11256244,
                "by_evidence": {
                  "through_separation": 1242368,
                  "after_separation": 7106268,
                  "no_separation": 1736523,
                  "closeout": 1171085
                },
                "median": 474721.0,
                "peak_input": 70038
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 4,
                  "evidence": 2,
                  "correct": 1,
                  "supported": 1
                },
                "m2": {
                  "sessions": 4,
                  "evidence": 1,
                  "correct": 1,
                  "supported": 0
                },
                "m3": {
                  "sessions": 4,
                  "evidence": 3,
                  "correct": 0,
                  "supported": 0
                },
                "m4": {
                  "sessions": 4,
                  "evidence": 4,
                  "correct": 0,
                  "supported": 0
                }
              },
              "operations": 567,
              "valid_measurements": 181,
              "protocol_errors": 23,
              "refusals": 11,
              "recovery": 0.030941632276282556,
              "skill": -0.32685,
              "factors": {
                "selectivity": 0.3125,
                "transport": 0.4375
              },
              "executed_handovers": 11
            },
            "long_bench": {
              "sessions": 32,
              "evidence": 20,
              "correct": 5,
              "supported": 3,
              "unanswered": 0,
              "usage": {
                "requests": 2191,
                "input": 188032219,
                "hit": 184363264,
                "miss": 3668955,
                "output": 370674,
                "total": 188402893,
                "by_evidence": {
                  "through_separation": 20664670,
                  "after_separation": 133053219,
                  "no_separation": 30581123,
                  "closeout": 4103881
                },
                "median": 3615003.5,
                "peak_input": 338437
              },
              "by_mechanism": {
                "m1": {
                  "sessions": 4,
                  "evidence": 3,
                  "correct": 0,
                  "supported": 0
                },
                "m2": {
                  "sessions": 4,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 1
                },
                "m3": {
                  "sessions": 4,
                  "evidence": 3,
                  "correct": 0,
                  "supported": 0
                },
                "m4": {
                  "sessions": 4,
                  "evidence": 2,
                  "correct": 2,
                  "supported": 1
                },
                "m5": {
                  "sessions": 4,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                },
                "m6": {
                  "sessions": 4,
                  "evidence": 3,
                  "correct": 1,
                  "supported": 1
                },
                "m7": {
                  "sessions": 4,
                  "evidence": 3,
                  "correct": 0,
                  "supported": 0
                },
                "m8": {
                  "sessions": 4,
                  "evidence": 2,
                  "correct": 0,
                  "supported": 0
                }
              },
              "operations": 4655,
              "valid_measurements": 1394,
              "protocol_errors": 163,
              "refusals": 368,
              "recovery": 1.7350668406211978e-12,
              "skill": -0.15581250000000005,
              "factors": {
                "thermal": 0.40625,
                "product": 0.53125,
                "impurity": 0.5
              },
              "positive_new_product": 0,
              "mean_new_product_lower_bound_mmol": 0.0
            }
          },
          "plans": [
            {
              "lab": "dialysis",
              "form": "reference",
              "matched": 0.03937022658841001,
              "best": 0.056890594836505895,
              "gain": -0.017520368248095882,
              "swap": {
                "selectivity": -0.00041602675204331814,
                "transport": 0.03937022658841001
              },
              "changed": {
                "pairs": 8,
                "source": 0.03937022658841001,
                "frozen": 0.03979785470354519,
                "fresh": 0.022513037964155106,
                "frozen_minus_source": 0.00042762811513517504,
                "fresh_minus_frozen": -0.01728481673939008
              },
              "sessions": 8,
              "evidence": 4,
              "correct": 0,
              "supported": 0
            },
            {
              "lab": "dialysis",
              "form": "transfer",
              "matched": 0.022513037964155106,
              "best": 0.061590629977106695,
              "gain": -0.03907759201295159,
              "swap": {
                "selectivity": 0.0009843927288117824,
                "transport": -0.016196269094113865
              },
              "changed": {
                "pairs": 8,
                "source": 0.022513037964155106,
                "frozen": 0.023025045114257053,
                "fresh": 0.03937022658841001,
                "frozen_minus_source": 0.0005120071501019466,
                "fresh_minus_frozen": 0.016345181474152957
              },
              "sessions": 8,
              "evidence": 6,
              "correct": 2,
              "supported": 1
            },
            {
              "lab": "long_bench",
              "form": "reference",
              "matched": 1.115153863372732e-12,
              "best": 9.474229370387638e-12,
              "gain": -8.359075507014905e-12,
              "swap": {
                "thermal": -2.0613872839974033e-13,
                "product": -3.2760440345495122e-15,
                "impurity": -1.2284818580049813e-12
              },
              "changed": {
                "pairs": 12,
                "source": 1.4578157799407249e-12,
                "frozen": 1.4577517596521914e-12,
                "fresh": 3.0977005831079896e-12,
                "frozen_minus_source": -6.402028853372795e-17,
                "fresh_minus_frozen": 1.6399488234557984e-12
              },
              "unchanged": {
                "pairs": 4,
                "source": 8.716811366875349e-14,
                "frozen": 8.716811366875349e-14,
                "fresh": 1.2681752215468473e-13,
                "frozen_minus_source": 0.0,
                "fresh_minus_frozen": 3.9649408485931255e-14
              },
              "sessions": 16,
              "evidence": 12,
              "correct": 3,
              "supported": 1
            },
            {
              "lab": "long_bench",
              "form": "transfer",
              "matched": 2.3549798178696636e-12,
              "best": 1.2918720665666355e-11,
              "gain": -1.0563740847796693e-11,
              "swap": {
                "thermal": 2.2356644944801597e-13,
                "product": 1.3547720488594636e-14,
                "impurity": 2.854500505953143e-14
              },
              "changed": {
                "pairs": 12,
                "source": 3.0977005831079896e-12,
                "frozen": 3.095930782622977e-12,
                "fresh": 1.4578157799407249e-12,
                "frozen_minus_source": -1.7698004850128352e-15,
                "fresh_minus_frozen": -1.6381150026822521e-12
              },
              "unchanged": {
                "pairs": 4,
                "source": 1.2681752215468473e-13,
                "frozen": 1.2681752215468473e-13,
                "fresh": 8.716811366875349e-14,
                "frozen_minus_source": 0.0,
                "fresh_minus_frozen": -3.9649408485931255e-14
              },
              "sessions": 16,
              "evidence": 8,
              "correct": 2,
              "supported": 2
            }
          ],
          "frozen_discriminate_score": null,
          "usage": {
            "requests": 2665,
            "input": 199252867,
            "hit": 195086326,
            "miss": 4166541,
            "output": 406270,
            "total": 199659137,
            "by_evidence": {
              "through_separation": 21907038,
              "after_separation": 140159487,
              "no_separation": 32317646,
              "closeout": 5274966
            },
            "median": 2103574.0,
            "peak_input": 338437
          }
        }
      }
    }
  }
};
