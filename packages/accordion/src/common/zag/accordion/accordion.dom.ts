import { getByOwnerId } from "@spark/shared/common/zag/dom-query/shared.ts";
import { nextById } from "@spark/shared/common/zag/dom-query/index.ts";
import { prevById } from "@spark/shared/common/zag/dom-query/index.ts";
import { queryAll } from "@spark/shared/common/zag/dom-query/index.ts";
import { first } from "@spark/shared/common/zag/utils/index.ts";
import { last } from "@spark/shared/common/zag/utils/index.ts";
import type { Scope } from "@spark/shared/common/zag/core/index.ts";

export const getRootId = (ctx: Scope) => ctx.ids?.root ?? `accordion:${ctx.id}`
export const getItemId = (ctx: Scope, value: string) => ctx.ids?.item?.(value) ?? `accordion:${ctx.id}:item:${value}`
export const getItemContentId = (ctx: Scope, value: string) =>
  ctx.ids?.itemContent?.(value) ?? `accordion:${ctx.id}:content:${value}`
export const getItemTriggerId = (ctx: Scope, value: string) =>
  ctx.ids?.itemTrigger?.(value) ?? `accordion:${ctx.id}:trigger:${value}`

export const getRootEl = (ctx: Scope) => ctx.getById(getRootId(ctx))
export const getTriggerEls = (ctx: Scope) => {
  const selector = `[data-controls]${getByOwnerId(getRootId(ctx))}:not([disabled])`
  return queryAll(getRootEl(ctx), selector)
}

export const getFirstTriggerEl = (ctx: Scope) => first(getTriggerEls(ctx))
export const getLastTriggerEl = (ctx: Scope) => last(getTriggerEls(ctx))
export const getNextTriggerEl = (ctx: Scope, id: string) => nextById(getTriggerEls(ctx), getItemTriggerId(ctx, id))
export const getPrevTriggerEl = (ctx: Scope, id: string) => prevById(getTriggerEls(ctx), getItemTriggerId(ctx, id))
