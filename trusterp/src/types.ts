export type TBundle = {
  bundle_key: string
  bundle_name: string
}

export type TListField = {
  field_name : string
  field_type: string
  field_label: string
}

export type TRoutes = {
  detail_fields?: TListField[]
  is_parent: boolean
  list_fields?: TListField[]
  route_key: string
  route_label: string
  target_doctype: string | null
  children: TRoutes[]
  icon: string
}

export type TConfig = {
  bundle: TBundle
  routes: TRoutes[]
}
