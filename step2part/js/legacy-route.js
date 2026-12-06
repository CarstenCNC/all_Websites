"use strict";
var target = location.protocol === "file:" ? "maschinenpark/index.html" : "maschinenpark/";
location.replace(target + location.search + location.hash);
