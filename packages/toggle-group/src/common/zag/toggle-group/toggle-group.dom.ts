import type { Scope } from "@spark/shared/common/zag/core/index.ts";
import { getByOwnerId } from "@spark/shared/common/zag/dom-query/shared.ts";
import { nextById } from "@spark/shared/common/zag/dom-query/index.ts";
import { prevById } from "@spark/shared/common/zag/dom-query/index.ts";
import { queryAll } from "@spark/shared/common/zag/dom-query/index.ts";
import { first } from "@spark/shared/common/zag/utils/index.ts";
import { last } from "@spark/shared/common/zag/utils/index.ts";

export const getRootId = (ctx: Scope) => ctx.ids?.root ?? `toggle-group:${ctx.id}`
export const getItemId = (ctx: Scope, value: string) => ctx.ids?.item?.(value) ?? `toggle-group:${ctx.id}:${value}`

export const getRootEl = (ctx: Scope) => ctx.getById(getRootId(ctx))
export const getElements = (ctx: Scope) => {
  const selector = `${getByOwnerId(getRootId(ctx))}:not([data-disabled])`
  return queryAll(getRootEl(ctx), selector)
}
export const getFirstEl = (ctx: Scope) => first(getElements(ctx))
export const getLastEl = (ctx: Scope) => last(getElements(ctx))
export const getNextEl = (ctx: Scope, id: string, loopFocus: boolean) => nextById(getElements(ctx), id, loopFocus)
export const getPrevEl = (ctx: Scope, id: string, loopFocus: boolean) => prevById(getElements(ctx), id, loopFocus)
