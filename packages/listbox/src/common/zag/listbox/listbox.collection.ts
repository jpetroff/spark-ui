import { GridCollection } from "@spark/shared/common/zag/collection/grid-collection.ts";
import { ListCollection } from "@spark/shared/common/zag/collection/list-collection.ts";
import { type CollectionItem } from "@spark/shared/common/zag/collection/types.ts";
import { type CollectionOptions } from "@spark/shared/common/zag/collection/types.ts";
import { type GridCollectionOptions } from "@spark/shared/common/zag/collection/grid-collection.ts";

export const collection = <T extends CollectionItem>(options: CollectionOptions<T>): ListCollection<T> => {
  return new ListCollection<T>(options)
}

collection.empty = (): ListCollection<CollectionItem> => {
  return new ListCollection<CollectionItem>({ items: [] })
}

export const gridCollection = <T extends CollectionItem>(options: GridCollectionOptions<T>): GridCollection<T> => {
  return new GridCollection<T>(options)
}

gridCollection.empty = (): GridCollection<CollectionItem> => {
  return new GridCollection<CollectionItem>({ items: [], columnCount: 0 })
}
