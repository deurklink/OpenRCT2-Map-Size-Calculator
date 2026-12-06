(function () {
    var pluginName = "Map size calculator";
    var windowClassification = "map-size-calculator";
    var mapBorderTiles = 2;

    function main() {
        if (typeof ui !== "undefined") {
            ui.registerMenuItem("Calculate map size", openWindow);
        }
    }

    function openWindow() {
        var existing = ui.getWindow(windowClassification);

        if (existing) {
            existing.bringToFront();
            return;
        }

        var size = map.size;
        var labels = makeSizeLabels(size);
        var window = ui.openWindow({
            classification: windowClassification,
            title: pluginName,
            width: 250,
            height: 83,
            minWidth: 250,
            maxWidth: 250,
            minHeight: 83,
            maxHeight: 83,
            colours: [24, 26],
            widgets: [
                makeLabel("xSize", 20, labels.x),
                makeLabel("ySize", 38, labels.y),
                makeLabel("totalTiles", 59, labels.total)
            ],
            onUpdate: function () {
                var currentSize = map.size;
                if (currentSize.x === size.x && currentSize.y === size.y) {
                    return;
                }

                var currentLabels = makeSizeLabels(currentSize);
                window.findWidget("xSize").text = currentLabels.x;
                window.findWidget("ySize").text = currentLabels.y;
                window.findWidget("totalTiles").text = currentLabels.total;
                size = currentSize;
            }
        });
    }

    function makeSizeLabels(size) {
        // Match the dimensions shown in OpenRCT2's Map window.
        var x = size.x - mapBorderTiles;
        var y = size.y - mapBorderTiles;
        return {
            x: "X size: " + x + " tiles",
            y: "Y size: " + y + " tiles",
            total: "Total tiles: " + x + " × " + y + " = " + (x * y)
        };
    }

    function makeLabel(name, y, text) {
        return {
            type: "label",
            name: name,
            x: 10,
            y: y,
            width: 230,
            height: 14,
            text: text
        };
    }

    registerPlugin({
        name: pluginName,
        version: "1.1.0",
        type: "local",
        minApiVersion: 77,
        targetApiVersion: context.apiVersion,
        main: main
    });
})();
