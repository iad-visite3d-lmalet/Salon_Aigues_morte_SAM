var APP_DATA = {
  "scenes": [
    {
      "id": "0-galerie",
      "name": "Galerie et devanture",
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
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.6493361431346414,
        "pitch": 0.19634954084936207,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -1.6493361431346414,
          "pitch": 0.5694136684631501,
          "rotation": 0,
          "target": "1-accueil"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-accueil",
      "name": "Accueil et entrée",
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
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.0995574287564276,
        "pitch": 0.27488935718910695,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.452986602285279,
          "pitch": 0.6872233929727672,
          "rotation": 0,
          "target": "0-galerie"
        },
        {
          "yaw": -2.631083847381452,
          "pitch": 0.4123340357836603,
          "rotation": 0,
          "target": "2-espace-coiffure"
        },
        {
          "yaw": -0.7853981633974483,
          "pitch": 0.31415926535897926,
          "rotation": 0,
          "target": "4-barbier"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-espace-coiffure",
      "name": "Espace coiffure",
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
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.942477796076938,
        "pitch": 0.27488935718910695,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 0.7853981633974483,
          "pitch": 0.6872233929727672,
          "rotation": 0,
          "target": "1-accueil"
        },
        {
          "yaw": -2.128429022807085,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "3-bacs"
        },
        {
          "yaw": -0.7068583470577033,
          "pitch": 0.4908738521234052,
          "rotation": 0,
          "target": "4-barbier"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-bacs",
      "name": "Bacs de lavage",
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
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.8246680715673206,
        "pitch": 0.23561944901923434,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -1.6414821615006667,
          "pitch": 0.6479534848028949,
          "rotation": 0,
          "target": "2-espace-coiffure"
        },
        {
          "yaw": 2.9648780668253676,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "4-barbier"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-barbier",
      "name": "Espace barbier",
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
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 1.7671458676442586,
        "pitch": 0.19634954084936207,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -0.942477796076938,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "2-espace-coiffure"
        },
        {
          "yaw": 0.2748893571891066,
          "pitch": 0.471238898038469,
          "rotation": 0,
          "target": "3-bacs"
        },
        {
          "yaw": -1.4922565104551517,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "1-accueil"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Salon de coiffure Saint Algue · Aigues-Mortes",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
