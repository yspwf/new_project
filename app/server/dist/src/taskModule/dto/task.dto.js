"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskStatus = exports.PriorityMap = void 0;
var PriorityMap;
(function (PriorityMap) {
    PriorityMap[PriorityMap["high"] = 0] = "high";
    PriorityMap[PriorityMap["medium"] = 1] = "medium";
    PriorityMap[PriorityMap["low"] = 2] = "low";
})(PriorityMap = exports.PriorityMap || (exports.PriorityMap = {}));
var taskStatus;
(function (taskStatus) {
    taskStatus[taskStatus["todo"] = 0] = "todo";
    taskStatus[taskStatus["inProgress"] = 1] = "inProgress";
    taskStatus[taskStatus["review"] = 2] = "review";
    taskStatus[taskStatus["done"] = 3] = "done";
})(taskStatus = exports.taskStatus || (exports.taskStatus = {}));
//# sourceMappingURL=task.dto.js.map