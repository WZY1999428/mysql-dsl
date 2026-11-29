"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueryOperatorMap = exports.SelectMode = exports.SelectType = void 0;
var SelectType;
(function (SelectType) {
    SelectType[SelectType["raw"] = 0] = "raw";
    SelectType[SelectType["array"] = 1] = "array";
    SelectType[SelectType["jsonObject"] = 2] = "jsonObject";
    SelectType[SelectType["jsonArray"] = 3] = "jsonArray";
})(SelectType || (exports.SelectType = SelectType = {}));
var SelectMode;
(function (SelectMode) {
    SelectMode["select"] = "select";
    SelectMode["exists"] = "exists";
    SelectMode["count"] = "count";
    SelectMode["max"] = "max";
    SelectMode["min"] = "min";
    SelectMode["sum"] = "sum";
    SelectMode["avg"] = "avg";
})(SelectMode || (exports.SelectMode = SelectMode = {}));
exports.QueryOperatorMap = {
    '$eq': "=",
    '$ne': "!=",
    '$gt': ">",
    '$gte': ">=",
    '$lt': "<",
    '$lte': "<=",
    '$in': "IN",
    '$nin': "NOT IN",
    '$like': "LIKE",
    '$nlike': "NOT LIKE",
    "$between": "BETWEEN",
    "$select": "SELECT",
    "$exists": "EXISTS",
    "$col": "COL",
    "$case": "CASE"
};
