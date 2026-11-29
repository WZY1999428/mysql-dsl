export var SelectType;
(function (SelectType) {
    SelectType[SelectType["raw"] = 0] = "raw";
    SelectType[SelectType["array"] = 1] = "array";
    SelectType[SelectType["jsonObject"] = 2] = "jsonObject";
    SelectType[SelectType["jsonArray"] = 3] = "jsonArray";
})(SelectType || (SelectType = {}));
export var SelectMode;
(function (SelectMode) {
    SelectMode["select"] = "select";
    SelectMode["exists"] = "exists";
    SelectMode["count"] = "count";
    SelectMode["max"] = "max";
    SelectMode["min"] = "min";
    SelectMode["sum"] = "sum";
    SelectMode["avg"] = "avg";
})(SelectMode || (SelectMode = {}));
export const QueryOperatorMap = {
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
