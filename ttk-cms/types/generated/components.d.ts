import type { Schema, Struct } from '@strapi/strapi';

export interface NavigationMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_navigation_menu_items';
  info: {
    description: '\u5BFC\u822A\u83DC\u5355\u7684\u7B2C\u4E00\u7EA7\u94FE\u63A5\uFF0C\u53EF\u6DFB\u52A0\u4E8C\u7EA7\u83DC\u5355';
    displayName: '\u4E00\u7EA7\u83DC\u5355\u9879';
  };
  attributes: {
    children: Schema.Attribute.Component<'navigation.sub-menu-item', true>;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    key: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface NavigationSubMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_navigation_sub_menu_items';
  info: {
    description: '\u5BFC\u822A\u83DC\u5355\u7684\u7B2C\u4E8C\u7EA7\u94FE\u63A5\uFF0C\u53EF\u7EE7\u7EED\u6DFB\u52A0\u4E09\u7EA7\u83DC\u5355';
    displayName: '\u4E8C\u7EA7\u83DC\u5355\u9879';
  };
  attributes: {
    children: Schema.Attribute.Component<'navigation.third-menu-item', true>;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface NavigationThirdMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_navigation_third_menu_items';
  info: {
    description: '\u5BFC\u822A\u83DC\u5355\u7684\u7B2C\u4E09\u7EA7\u94FE\u63A5';
    displayName: '\u4E09\u7EA7\u83DC\u5355\u9879';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    isActive: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface ProductFunctionIcon extends Struct.ComponentSchema {
  collectionName: 'components_product_function_icons';
  info: {
    description: '\u4EA7\u54C1\u8BE6\u60C5\u9875\u529F\u80FD\u56FE\u6807\uFF0C\u53EF\u9009\u62E9\u9632\u6C34\u3001\u9632\u98CE\u3001\u900F\u6C14\u3001\u9AD8\u5F39\u7B49';
    displayName: '\u529F\u80FD\u56FE\u6807';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      [
        '\u9632\u6C34',
        '\u9632\u98CE',
        '\u900F\u6C14',
        '\u9AD8\u5F39',
        '\u73AF\u4FDD\u518D\u751F',
        '\u4FDD\u6696',
        '\u8212\u9002',
        '\u6297\u7D2B\u5916\u7EBF',
        '\u6297\u83CC',
      ]
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'\u9632\u6C34'>;
    labelEn: Schema.Attribute.String;
    labelZh: Schema.Attribute.String & Schema.Attribute.Required;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface ProductUsageIcon extends Struct.ComponentSchema {
  collectionName: 'components_product_usage_icons';
  info: {
    description: '\u4EA7\u54C1\u8BE6\u60C5\u9875\u4F7F\u7528\u573A\u666F\u56FE\u6807\uFF0C\u53EF\u9009\u62E9\u6237\u5916\u3001\u9A91\u884C\u3001\u8DD1\u6B65\u3001\u8F6F\u58F3\u7B49';
    displayName: '\u573A\u666F\u56FE\u6807';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      [
        '\u6237\u5916',
        '\u9A91\u884C',
        '\u8DD1\u6B65',
        '\u5F92\u6B65',
        '\u8F6F\u58F3',
        '\u96E8\u8863',
        '\u73AF\u4FDD\u670D\u88C5',
        '\u901A\u52E4',
        '\u4FDD\u6696\u670D\u88C5',
        '\u4F11\u95F2',
      ]
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'\u6237\u5916'>;
    labelEn: Schema.Attribute.String;
    labelZh: Schema.Attribute.String & Schema.Attribute.Required;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface QaQaOption extends Struct.ComponentSchema {
  collectionName: 'components_qa_qa_options';
  info: {
    description: '\u4EA7\u54C1\u9009\u578B\u95EE\u7B54\u7684\u5355\u4E2A\u9009\u9879\uFF0C\u53EF\u5173\u8054\u63A8\u8350\u4EA7\u54C1';
    displayName: '\u95EE\u7B54\u9009\u9879';
  };
  attributes: {
    labelEn: Schema.Attribute.String;
    labelZh: Schema.Attribute.String & Schema.Attribute.Required;
    recommendedProducts: Schema.Attribute.Relation<
      'oneToMany',
      'api::product.product'
    >;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'navigation.menu-item': NavigationMenuItem;
      'navigation.sub-menu-item': NavigationSubMenuItem;
      'navigation.third-menu-item': NavigationThirdMenuItem;
      'product.function-icon': ProductFunctionIcon;
      'product.usage-icon': ProductUsageIcon;
      'qa.qa-option': QaQaOption;
    }
  }
}
