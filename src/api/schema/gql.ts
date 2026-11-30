/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  mutation submitContactForm($input: ContactFormInput!) {\n    submitContactForm(input: $input) {\n      success\n      message\n    }\n  }\n": typeof types.SubmitContactFormDocument,
    "\n  query getIndividualItem($id: ID!) {\n    getIndividualItem(id: $id) {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n  ": typeof types.GetIndividualItemDocument,
    "\n  query listAllServices {\n    listAllServices {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n": typeof types.ListAllServicesDocument,
    "\n  query listMainSiteServices {\n    listMainSiteServices {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n": typeof types.ListMainSiteServicesDocument,
};
const documents: Documents = {
    "\n  mutation submitContactForm($input: ContactFormInput!) {\n    submitContactForm(input: $input) {\n      success\n      message\n    }\n  }\n": types.SubmitContactFormDocument,
    "\n  query getIndividualItem($id: ID!) {\n    getIndividualItem(id: $id) {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n  ": types.GetIndividualItemDocument,
    "\n  query listAllServices {\n    listAllServices {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n": types.ListAllServicesDocument,
    "\n  query listMainSiteServices {\n    listMainSiteServices {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n": types.ListMainSiteServicesDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation submitContactForm($input: ContactFormInput!) {\n    submitContactForm(input: $input) {\n      success\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation submitContactForm($input: ContactFormInput!) {\n    submitContactForm(input: $input) {\n      success\n      message\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query getIndividualItem($id: ID!) {\n    getIndividualItem(id: $id) {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n  "): (typeof documents)["\n  query getIndividualItem($id: ID!) {\n    getIndividualItem(id: $id) {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query listAllServices {\n    listAllServices {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n"): (typeof documents)["\n  query listAllServices {\n    listAllServices {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query listMainSiteServices {\n    listMainSiteServices {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n"): (typeof documents)["\n  query listMainSiteServices {\n    listMainSiteServices {\n      category\n      createdAt\n      description\n      isActive\n      id\n      name\n      price\n      updatedAt\n      estimatedDuration\n      pricingModel\n      servicePillar\n      showOnMainSite\n      targetClient\n      purchaseMode\n      chargeAmount\n      rateType\n      section\n      sortOrder\n      previewUrl\n      includes\n      isAddOn\n      tiers {\n        name\n        price\n        chargeAmount\n        includes\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;