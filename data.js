var APP_DATA = {
  "scenes": [
    {
      "id": "0-view-1",
      "name": "view 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.1540474061526389,
        "pitch": -0.002323396511549447,
        "fov": 1.3911794189911846
      },
      "linkHotspots": [
        {
          "yaw": -0.08032175023939558,
          "pitch": 0.12085932757226558,
          "rotation": 6.283185307179586,
          "target": "1-view-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-view-2",
      "name": "view 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -3.1076863609022443,
        "pitch": 0.07457594074583085,
        "fov": 1.3911794189911846
      },
      "linkHotspots": [
        {
          "yaw": 0,
          "pitch": 0,
          "rotation": 0,
          "target": "2-view-3"
        },
        {
          "yaw": -3.1076863609022443,
          "pitch": 0.07457594074583085,
          "rotation": 0,
          "target": "0-view-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-view-3",
      "name": "view 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.0013480813704269679,
        "pitch": -0.007439462133639552,
        "fov": 1.3911794189911846
      },
      "linkHotspots": [
        {
          "yaw": -0.0013480813704269679,
          "pitch": -0.007439462133639552,
          "rotation": 0,
          "target": "3-view-4"
        },
        {
          "yaw": 3.122881717369612,
          "pitch": 0.25967730254793153,
          "rotation": 0,
          "target": "1-view-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-view-4",
      "name": "view 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.07692043868325271,
        "pitch": 3.552713678800501e-15,
        "fov": 1.3911794189911846
      },
      "linkHotspots": [
        {
          "yaw": 0.39027096499701486,
          "pitch": 0.09931388706828415,
          "rotation": 0.7853981633974483,
          "target": "4-view-5"
        },
        {
          "yaw": -3.0073786420084083,
          "pitch": 0.005963587939724846,
          "rotation": 0,
          "target": "2-view-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-view-5",
      "name": "view 5",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.2028428756886216,
          "pitch": 0.1791014741869219,
          "rotation": 0,
          "target": "1-view-2"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "church dining",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
