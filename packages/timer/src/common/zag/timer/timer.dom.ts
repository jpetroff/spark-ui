import type { Scope } from "@spark/shared/common/zag/core/index.ts";

export const getRootId = (ctx: Scope) => ctx.ids?.root ?? `timer:${ctx.id}:root`
export const getAreaId = (ctx: Scope) => ctx.ids?.area ?? `timer:${ctx.id}:area`
export const getAreaEl = (ctx: Scope) => ctx.getById(getAreaId(ctx))
