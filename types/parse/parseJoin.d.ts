import type { Join, JoinSelectOption } from "./operators/aggregate.js";
declare function parseJoin(joins: Join[]): {
    joinSql: string;
    select: string;
    params: any[];
};
export declare function parseJoinSelectType(item: JoinSelectOption, alias: string, table: string): string;
export default parseJoin;
//# sourceMappingURL=parseJoin.d.ts.map