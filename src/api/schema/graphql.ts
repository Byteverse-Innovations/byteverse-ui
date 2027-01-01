/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  AWSDate: { input: any; output: any; }
  AWSDateTime: { input: any; output: any; }
  AWSEmail: { input: any; output: any; }
  AWSJSON: { input: any; output: any; }
  AWSTimestamp: { input: any; output: any; }
  AWSURL: { input: any; output: any; }
};

export type Audit = {
  __typename?: 'Audit';
  auditedAt?: Maybe<Scalars['String']['output']>;
  auditor?: Maybe<Scalars['String']['output']>;
  clientEmail?: Maybe<Scalars['String']['output']>;
  clientName?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['String']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  sections: Array<AuditRunSection>;
  status: Scalars['String']['output'];
  summary?: Maybe<Scalars['String']['output']>;
  target: Scalars['String']['output'];
  templateId?: Maybe<Scalars['String']['output']>;
  templateName?: Maybe<Scalars['String']['output']>;
  templateVersion?: Maybe<Scalars['Int']['output']>;
  title: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export type AuditItem = {
  __typename?: 'AuditItem';
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  referenceUrl?: Maybe<Scalars['String']['output']>;
  remediation?: Maybe<Scalars['String']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
};

export type AuditItemInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  label: Scalars['String']['input'];
  referenceUrl?: InputMaybe<Scalars['String']['input']>;
  remediation?: InputMaybe<Scalars['String']['input']>;
  sortOrder?: InputMaybe<Scalars['Int']['input']>;
};

export type AuditRunItem = {
  __typename?: 'AuditRunItem';
  assignee?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  dueDate?: Maybe<Scalars['String']['output']>;
  evidenceUrl?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  note?: Maybe<Scalars['String']['output']>;
  referenceUrl?: Maybe<Scalars['String']['output']>;
  remediation?: Maybe<Scalars['String']['output']>;
  severity?: Maybe<Scalars['String']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
};

export type AuditRunItemInput = {
  assignee?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  dueDate?: InputMaybe<Scalars['String']['input']>;
  evidenceUrl?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  label: Scalars['String']['input'];
  note?: InputMaybe<Scalars['String']['input']>;
  referenceUrl?: InputMaybe<Scalars['String']['input']>;
  remediation?: InputMaybe<Scalars['String']['input']>;
  severity?: InputMaybe<Scalars['String']['input']>;
  sortOrder?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};

export type AuditRunSection = {
  __typename?: 'AuditRunSection';
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  items: Array<AuditRunItem>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  title: Scalars['String']['output'];
};

export type AuditRunSectionInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  items: Array<AuditRunItemInput>;
  sortOrder?: InputMaybe<Scalars['Int']['input']>;
  title: Scalars['String']['input'];
};

export type AuditSection = {
  __typename?: 'AuditSection';
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  items: Array<AuditItem>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  title: Scalars['String']['output'];
};

export type AuditSectionInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  items: Array<AuditItemInput>;
  sortOrder?: InputMaybe<Scalars['Int']['input']>;
  title: Scalars['String']['input'];
};

export enum AuditStatus {
  Archived = 'ARCHIVED',
  Completed = 'COMPLETED',
  Draft = 'DRAFT',
  InProgress = 'IN_PROGRESS'
}

export type AuditTemplate = {
  __typename?: 'AuditTemplate';
  category?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['String']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  sections: Array<AuditSection>;
  updatedAt?: Maybe<Scalars['String']['output']>;
  version?: Maybe<Scalars['Int']['output']>;
};

export type CompleteNotionOAuthInput = {
  code: Scalars['String']['input'];
  state: Scalars['String']['input'];
};

export type ContactFormInput = {
  company?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  message: Scalars['String']['input'];
  name: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
  subject: Scalars['String']['input'];
};

export type ContactFormResponse = {
  __typename?: 'ContactFormResponse';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ContactSubmission = {
  __typename?: 'ContactSubmission';
  company?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  message: Scalars['String']['output'];
  name: Scalars['String']['output'];
  phone?: Maybe<Scalars['String']['output']>;
  subject: Scalars['String']['output'];
};

export type CreateAuditInput = {
  auditedAt?: InputMaybe<Scalars['String']['input']>;
  auditor?: InputMaybe<Scalars['String']['input']>;
  clientEmail?: InputMaybe<Scalars['String']['input']>;
  clientName?: InputMaybe<Scalars['String']['input']>;
  sections?: InputMaybe<Array<AuditRunSectionInput>>;
  status?: InputMaybe<AuditStatus>;
  summary?: InputMaybe<Scalars['String']['input']>;
  target: Scalars['String']['input'];
  templateId?: InputMaybe<Scalars['String']['input']>;
  templateName?: InputMaybe<Scalars['String']['input']>;
  templateVersion?: InputMaybe<Scalars['Int']['input']>;
  title: Scalars['String']['input'];
};

export type CreateAuditTemplateInput = {
  category?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  sections: Array<AuditSectionInput>;
};

export type CreateInvoiceInput = {
  clientEmail: Scalars['String']['input'];
  clientName: Scalars['String']['input'];
  dueDate?: InputMaybe<Scalars['String']['input']>;
  lineItems: Array<LineItemInput>;
  quoteId: Scalars['String']['input'];
  total: Scalars['Float']['input'];
};

export type CreateQuoteInput = {
  clientEmail: Scalars['String']['input'];
  clientName: Scalars['String']['input'];
  lineItems: Array<LineItemInput>;
  monthlyCostEstimate?: InputMaybe<Scalars['String']['input']>;
  quoteSummary?: InputMaybe<Scalars['String']['input']>;
  status: QuoteStatus;
  timelineEvents?: InputMaybe<Array<TimelineEventInput>>;
  total: Scalars['Float']['input'];
};

export type CreateServiceInput = {
  category?: InputMaybe<Scalars['String']['input']>;
  chargeAmount?: InputMaybe<Scalars['Float']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  estimatedDuration?: InputMaybe<Scalars['String']['input']>;
  includes?: InputMaybe<Array<Scalars['String']['input']>>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isAddOn?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  previewUrl?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['String']['input']>;
  pricingModel?: InputMaybe<Scalars['String']['input']>;
  purchaseMode?: InputMaybe<Scalars['String']['input']>;
  rateType?: InputMaybe<Scalars['String']['input']>;
  section?: InputMaybe<Scalars['String']['input']>;
  servicePillar?: InputMaybe<Scalars['String']['input']>;
  showOnMainSite?: InputMaybe<Scalars['Boolean']['input']>;
  sortOrder?: InputMaybe<Scalars['Int']['input']>;
  targetClient?: InputMaybe<Array<Scalars['String']['input']>>;
  tiers?: InputMaybe<Scalars['AWSJSON']['input']>;
};

export type CreateSquareCheckoutInput = {
  addonIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  customerEmail: Scalars['String']['input'];
  customerName: Scalars['String']['input'];
  customerPhone?: InputMaybe<Scalars['String']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  redirectUrl?: InputMaybe<Scalars['String']['input']>;
  serviceId: Scalars['ID']['input'];
};

export type Invoice = {
  __typename?: 'Invoice';
  clientEmail: Scalars['String']['output'];
  clientName: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['String']['output']>;
  dueDate?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  lineItems: Array<LineItem>;
  paidAt?: Maybe<Scalars['String']['output']>;
  quoteAssetsPrefix?: Maybe<Scalars['String']['output']>;
  quoteId: Scalars['String']['output'];
  status: InvoiceStatus;
  timelineEvents?: Maybe<Array<TimelineEvent>>;
  total: Scalars['Float']['output'];
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export enum InvoiceStatus {
  Overdue = 'OVERDUE',
  Paid = 'PAID',
  Pending = 'PENDING'
}

export type LineItem = {
  __typename?: 'LineItem';
  amount: Scalars['Float']['output'];
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  quantity: Scalars['Float']['output'];
  serviceId?: Maybe<Scalars['ID']['output']>;
  subLineItems: Array<LineItem>;
  title?: Maybe<Scalars['String']['output']>;
  unitPrice: Scalars['Float']['output'];
};

export type LineItemInput = {
  amount: Scalars['Float']['input'];
  description: Scalars['String']['input'];
  id?: InputMaybe<Scalars['ID']['input']>;
  quantity: Scalars['Float']['input'];
  serviceId?: InputMaybe<Scalars['ID']['input']>;
  subLineItems?: InputMaybe<Array<LineItemInput>>;
  title?: InputMaybe<Scalars['String']['input']>;
  unitPrice: Scalars['Float']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  acceptQuote?: Maybe<Quote>;
  completeNotionOAuth: NotionIntegrationStatus;
  convertQuoteToInvoice?: Maybe<Invoice>;
  createAudit: Audit;
  createAuditFromTemplate: Audit;
  createAuditTemplate: AuditTemplate;
  createQuote?: Maybe<Quote>;
  createService?: Maybe<Service>;
  createSquareCheckout: SquareCheckoutResult;
  deleteAudit?: Maybe<Scalars['Boolean']['output']>;
  deleteAuditTemplate?: Maybe<Scalars['Boolean']['output']>;
  deleteQuote?: Maybe<Scalars['Boolean']['output']>;
  deleteService?: Maybe<Scalars['Boolean']['output']>;
  generateQuoteClientPackage?: Maybe<Quote>;
  markInvoicePaid?: Maybe<Invoice>;
  notionOAuthUrl: NotionOAuthUrl;
  persistContactSubmission: ContactSubmission;
  queuePushQuoteToNotion: NotionSyncJob;
  queuePushServiceToNotion: NotionSyncJob;
  queueSyncQuotesToNotion: NotionSyncJob;
  queueSyncServicesFromNotion: NotionSyncJob;
  seedDefaultAuditTemplates: Array<AuditTemplate>;
  setAuditStatus?: Maybe<Audit>;
  submitContactForm: ContactFormResponse;
  testSquareConnection: TestSquareConnectionResult;
  updateAudit?: Maybe<Audit>;
  updateAuditItem?: Maybe<Audit>;
  updateAuditTemplate?: Maybe<AuditTemplate>;
  updateQuote?: Maybe<Quote>;
  updateService?: Maybe<Service>;
  updateSquareConfig: SquareConfig;
};


export type MutationAcceptQuoteArgs = {
  id: Scalars['ID']['input'];
  token: Scalars['String']['input'];
};


export type MutationCompleteNotionOAuthArgs = {
  input: CompleteNotionOAuthInput;
};


export type MutationConvertQuoteToInvoiceArgs = {
  quoteId: Scalars['ID']['input'];
};


export type MutationCreateAuditArgs = {
  input: CreateAuditInput;
};


export type MutationCreateAuditFromTemplateArgs = {
  input: CreateAuditInput;
  templateId: Scalars['ID']['input'];
};


export type MutationCreateAuditTemplateArgs = {
  input: CreateAuditTemplateInput;
};


export type MutationCreateQuoteArgs = {
  input: CreateQuoteInput;
};


export type MutationCreateServiceArgs = {
  input: CreateServiceInput;
};


export type MutationCreateSquareCheckoutArgs = {
  input: CreateSquareCheckoutInput;
};


export type MutationDeleteAuditArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteAuditTemplateArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteQuoteArgs = {
  id: Scalars['ID']['input'];
};


export type MutationDeleteServiceArgs = {
  id: Scalars['ID']['input'];
};


export type MutationGenerateQuoteClientPackageArgs = {
  quoteId: Scalars['ID']['input'];
};


export type MutationMarkInvoicePaidArgs = {
  id: Scalars['ID']['input'];
};


export type MutationPersistContactSubmissionArgs = {
  input: ContactFormInput;
};


export type MutationQueuePushQuoteToNotionArgs = {
  quoteId: Scalars['ID']['input'];
};


export type MutationQueuePushServiceToNotionArgs = {
  serviceId: Scalars['ID']['input'];
};


export type MutationSetAuditStatusArgs = {
  id: Scalars['ID']['input'];
  status: AuditStatus;
};


export type MutationSubmitContactFormArgs = {
  input: ContactFormInput;
};


export type MutationUpdateAuditArgs = {
  id: Scalars['ID']['input'];
  input: UpdateAuditInput;
};


export type MutationUpdateAuditItemArgs = {
  auditId: Scalars['ID']['input'];
  input: UpdateAuditRunItemInput;
  itemId: Scalars['ID']['input'];
  sectionId: Scalars['ID']['input'];
};


export type MutationUpdateAuditTemplateArgs = {
  id: Scalars['ID']['input'];
  input: UpdateAuditTemplateInput;
};


export type MutationUpdateQuoteArgs = {
  id: Scalars['ID']['input'];
  input: UpdateQuoteInput;
};


export type MutationUpdateServiceArgs = {
  id: Scalars['ID']['input'];
  input: UpdateServiceInput;
};


export type MutationUpdateSquareConfigArgs = {
  input: UpdateSquareConfigInput;
};

export type NotionIntegrationStatus = {
  __typename?: 'NotionIntegrationStatus';
  connected: Scalars['Boolean']['output'];
  quotePushConfigured: Scalars['Boolean']['output'];
  usesOAuth: Scalars['Boolean']['output'];
  workspaceName?: Maybe<Scalars['String']['output']>;
};

export type NotionOAuthUrl = {
  __typename?: 'NotionOAuthUrl';
  state: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type NotionSyncJob = {
  __typename?: 'NotionSyncJob';
  createdAt?: Maybe<Scalars['String']['output']>;
  errorMessage?: Maybe<Scalars['String']['output']>;
  jobId: Scalars['ID']['output'];
  quoteId?: Maybe<Scalars['ID']['output']>;
  serviceId?: Maybe<Scalars['ID']['output']>;
  status: Scalars['String']['output'];
  tenantId: Scalars['ID']['output'];
  type: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export type Query = {
  __typename?: 'Query';
  getAudit?: Maybe<Audit>;
  getAuditTemplate?: Maybe<AuditTemplate>;
  getIndividualItem?: Maybe<Service>;
  getInvoice?: Maybe<Invoice>;
  getQuote?: Maybe<Quote>;
  getQuoteByToken?: Maybe<Quote>;
  getQuoteClientPackageDownload: QuoteClientPackageDownload;
  getSquareConfig: SquareConfig;
  listAllServices: Array<Service>;
  listAuditTemplates: Array<AuditTemplate>;
  listAudits: Array<Audit>;
  listContactSubmissions: Array<ContactSubmission>;
  listInvoices: Array<Invoice>;
  listMainSiteServices: Array<Service>;
  listQuotes: Array<Quote>;
  notionIntegrationStatus: NotionIntegrationStatus;
  notionSyncJob?: Maybe<NotionSyncJob>;
};


export type QueryGetAuditArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetAuditTemplateArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetIndividualItemArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetInvoiceArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetQuoteArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetQuoteByTokenArgs = {
  token: Scalars['String']['input'];
};


export type QueryGetQuoteClientPackageDownloadArgs = {
  quoteId: Scalars['ID']['input'];
};


export type QueryNotionSyncJobArgs = {
  id: Scalars['ID']['input'];
};

export type Quote = {
  __typename?: 'Quote';
  clientEmail: Scalars['String']['output'];
  clientName: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['String']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  lineItems: Array<LineItem>;
  monthlyCostEstimate?: Maybe<Scalars['String']['output']>;
  quoteAssetsPrefix?: Maybe<Scalars['String']['output']>;
  quoteSummary?: Maybe<Scalars['String']['output']>;
  status: QuoteStatus;
  timelineEvents?: Maybe<Array<TimelineEvent>>;
  token?: Maybe<Scalars['String']['output']>;
  total: Scalars['Float']['output'];
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export type QuoteClientPackageDownload = {
  __typename?: 'QuoteClientPackageDownload';
  expiresAt: Scalars['String']['output'];
  files: Array<QuoteClientPackageFile>;
  prefix: Scalars['String']['output'];
  quoteId: Scalars['ID']['output'];
};

export type QuoteClientPackageFile = {
  __typename?: 'QuoteClientPackageFile';
  contentType: Scalars['String']['output'];
  downloadUrl: Scalars['String']['output'];
  fileName: Scalars['String']['output'];
  key: Scalars['String']['output'];
};

export enum QuoteStatus {
  Accepted = 'ACCEPTED',
  Declined = 'DECLINED',
  Draft = 'DRAFT',
  Sent = 'SENT'
}

export type Service = {
  __typename?: 'Service';
  category?: Maybe<Scalars['String']['output']>;
  chargeAmount?: Maybe<Scalars['Float']['output']>;
  createdAt?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  estimatedDuration?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  includes?: Maybe<Array<Scalars['String']['output']>>;
  isActive?: Maybe<Scalars['Boolean']['output']>;
  isAddOn?: Maybe<Scalars['Boolean']['output']>;
  name: Scalars['String']['output'];
  previewUrl?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['String']['output']>;
  pricingModel?: Maybe<Scalars['String']['output']>;
  purchaseMode?: Maybe<Scalars['String']['output']>;
  rateType?: Maybe<Scalars['String']['output']>;
  section?: Maybe<Scalars['String']['output']>;
  servicePillar?: Maybe<Scalars['String']['output']>;
  showOnMainSite?: Maybe<Scalars['Boolean']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  targetClient?: Maybe<Array<Scalars['String']['output']>>;
  tiers?: Maybe<Scalars['AWSJSON']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export type ServiceTier = {
  __typename?: 'ServiceTier';
  chargeAmount?: Maybe<Scalars['Float']['output']>;
  includes?: Maybe<Array<Scalars['String']['output']>>;
  name: Scalars['String']['output'];
  price?: Maybe<Scalars['String']['output']>;
};

export type ServiceTierInput = {
  chargeAmount?: InputMaybe<Scalars['Float']['input']>;
  includes?: InputMaybe<Array<Scalars['String']['input']>>;
  name: Scalars['String']['input'];
  price?: InputMaybe<Scalars['String']['input']>;
};

export type SquareCheckoutResult = {
  __typename?: 'SquareCheckoutResult';
  checkoutUrl: Scalars['String']['output'];
  orderId: Scalars['ID']['output'];
  paymentLinkId: Scalars['String']['output'];
  /** Total in USD dollars (catalog chargeAmount sum). */
  totalAmount: Scalars['Float']['output'];
};

export type SquareConfig = {
  __typename?: 'SquareConfig';
  accessTokenLast4?: Maybe<Scalars['String']['output']>;
  applicationId?: Maybe<Scalars['String']['output']>;
  enabled: Scalars['Boolean']['output'];
  environment: SquareEnvironment;
  hasAccessToken: Scalars['Boolean']['output'];
  locationId?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export enum SquareEnvironment {
  Production = 'PRODUCTION',
  Sandbox = 'SANDBOX'
}

export type SquareLocation = {
  __typename?: 'SquareLocation';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: Scalars['String']['output'];
};

export type TestSquareConnectionResult = {
  __typename?: 'TestSquareConnectionResult';
  locations: Array<SquareLocation>;
  message: Scalars['String']['output'];
  ok: Scalars['Boolean']['output'];
};

export type TimelineEvent = {
  __typename?: 'TimelineEvent';
  chartLabel: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  endDate: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  lineItemId?: Maybe<Scalars['ID']['output']>;
  sortOrder?: Maybe<Scalars['Int']['output']>;
  startDate: Scalars['String']['output'];
};

export type TimelineEventInput = {
  chartLabel: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  endDate: Scalars['String']['input'];
  id?: InputMaybe<Scalars['ID']['input']>;
  lineItemId?: InputMaybe<Scalars['ID']['input']>;
  sortOrder?: InputMaybe<Scalars['Int']['input']>;
  startDate: Scalars['String']['input'];
};

export type UpdateAuditInput = {
  auditedAt?: InputMaybe<Scalars['String']['input']>;
  auditor?: InputMaybe<Scalars['String']['input']>;
  clientEmail?: InputMaybe<Scalars['String']['input']>;
  clientName?: InputMaybe<Scalars['String']['input']>;
  sections?: InputMaybe<Array<AuditRunSectionInput>>;
  status?: InputMaybe<AuditStatus>;
  summary?: InputMaybe<Scalars['String']['input']>;
  target?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateAuditRunItemInput = {
  assignee?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  dueDate?: InputMaybe<Scalars['String']['input']>;
  evidenceUrl?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  note?: InputMaybe<Scalars['String']['input']>;
  referenceUrl?: InputMaybe<Scalars['String']['input']>;
  remediation?: InputMaybe<Scalars['String']['input']>;
  severity?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateAuditTemplateInput = {
  category?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  sections?: InputMaybe<Array<AuditSectionInput>>;
};

export type UpdateInvoiceInput = {
  paidAt?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<InvoiceStatus>;
};

export type UpdateQuoteInput = {
  clientEmail?: InputMaybe<Scalars['String']['input']>;
  clientName?: InputMaybe<Scalars['String']['input']>;
  lineItems?: InputMaybe<Array<LineItemInput>>;
  monthlyCostEstimate?: InputMaybe<Scalars['String']['input']>;
  quoteSummary?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<QuoteStatus>;
  timelineEvents?: InputMaybe<Array<TimelineEventInput>>;
  total?: InputMaybe<Scalars['Float']['input']>;
};

export type UpdateServiceInput = {
  category?: InputMaybe<Scalars['String']['input']>;
  chargeAmount?: InputMaybe<Scalars['Float']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  estimatedDuration?: InputMaybe<Scalars['String']['input']>;
  includes?: InputMaybe<Array<Scalars['String']['input']>>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  isAddOn?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  previewUrl?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['String']['input']>;
  pricingModel?: InputMaybe<Scalars['String']['input']>;
  purchaseMode?: InputMaybe<Scalars['String']['input']>;
  rateType?: InputMaybe<Scalars['String']['input']>;
  section?: InputMaybe<Scalars['String']['input']>;
  servicePillar?: InputMaybe<Scalars['String']['input']>;
  showOnMainSite?: InputMaybe<Scalars['Boolean']['input']>;
  sortOrder?: InputMaybe<Scalars['Int']['input']>;
  targetClient?: InputMaybe<Array<Scalars['String']['input']>>;
  tiers?: InputMaybe<Scalars['AWSJSON']['input']>;
};

export type UpdateSquareConfigInput = {
  /** When provided, rotates the Secrets Manager access token. Never returned by queries. */
  accessToken?: InputMaybe<Scalars['String']['input']>;
  applicationId?: InputMaybe<Scalars['String']['input']>;
  enabled?: InputMaybe<Scalars['Boolean']['input']>;
  environment?: InputMaybe<SquareEnvironment>;
  locationId?: InputMaybe<Scalars['String']['input']>;
};

export type SubmitContactFormMutationVariables = Exact<{
  input: ContactFormInput;
}>;


export type SubmitContactFormMutation = { __typename?: 'Mutation', submitContactForm: { __typename?: 'ContactFormResponse', success: boolean, message: string } };

export type GetIndividualItemQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type GetIndividualItemQuery = { __typename?: 'Query', getIndividualItem?: { __typename?: 'Service', category?: string | null, createdAt?: string | null, description?: string | null, isActive?: boolean | null, id: string, name: string, price?: string | null, updatedAt?: string | null, estimatedDuration?: string | null, pricingModel?: string | null, servicePillar?: string | null, showOnMainSite?: boolean | null, targetClient?: Array<string> | null, purchaseMode?: string | null, chargeAmount?: number | null, rateType?: string | null, section?: string | null, sortOrder?: number | null, previewUrl?: string | null, includes?: Array<string> | null, isAddOn?: boolean | null, tiers?: any | null } | null };

export type ListAllServicesQueryVariables = Exact<{ [key: string]: never; }>;


export type ListAllServicesQuery = { __typename?: 'Query', listAllServices: Array<{ __typename?: 'Service', category?: string | null, createdAt?: string | null, description?: string | null, isActive?: boolean | null, id: string, name: string, price?: string | null, updatedAt?: string | null, estimatedDuration?: string | null, pricingModel?: string | null, servicePillar?: string | null, showOnMainSite?: boolean | null, targetClient?: Array<string> | null, purchaseMode?: string | null, chargeAmount?: number | null, rateType?: string | null, section?: string | null, sortOrder?: number | null, previewUrl?: string | null, includes?: Array<string> | null, isAddOn?: boolean | null, tiers?: any | null }> };

export type ListMainSiteServicesQueryVariables = Exact<{ [key: string]: never; }>;


export type ListMainSiteServicesQuery = { __typename?: 'Query', listMainSiteServices: Array<{ __typename?: 'Service', category?: string | null, createdAt?: string | null, description?: string | null, isActive?: boolean | null, id: string, name: string, price?: string | null, updatedAt?: string | null, estimatedDuration?: string | null, pricingModel?: string | null, servicePillar?: string | null, showOnMainSite?: boolean | null, targetClient?: Array<string> | null, purchaseMode?: string | null, chargeAmount?: number | null, rateType?: string | null, section?: string | null, sortOrder?: number | null, previewUrl?: string | null, includes?: Array<string> | null, isAddOn?: boolean | null, tiers?: any | null }> };


export const SubmitContactFormDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"submitContactForm"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ContactFormInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"submitContactForm"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"success"}},{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]} as unknown as DocumentNode<SubmitContactFormMutation, SubmitContactFormMutationVariables>;
export const GetIndividualItemDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"getIndividualItem"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getIndividualItem"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"price"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"estimatedDuration"}},{"kind":"Field","name":{"kind":"Name","value":"pricingModel"}},{"kind":"Field","name":{"kind":"Name","value":"servicePillar"}},{"kind":"Field","name":{"kind":"Name","value":"showOnMainSite"}},{"kind":"Field","name":{"kind":"Name","value":"targetClient"}},{"kind":"Field","name":{"kind":"Name","value":"purchaseMode"}},{"kind":"Field","name":{"kind":"Name","value":"chargeAmount"}},{"kind":"Field","name":{"kind":"Name","value":"rateType"}},{"kind":"Field","name":{"kind":"Name","value":"section"}},{"kind":"Field","name":{"kind":"Name","value":"sortOrder"}},{"kind":"Field","name":{"kind":"Name","value":"previewUrl"}},{"kind":"Field","name":{"kind":"Name","value":"includes"}},{"kind":"Field","name":{"kind":"Name","value":"isAddOn"}},{"kind":"Field","name":{"kind":"Name","value":"tiers"}}]}}]}}]} as unknown as DocumentNode<GetIndividualItemQuery, GetIndividualItemQueryVariables>;
export const ListAllServicesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"listAllServices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listAllServices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"price"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"estimatedDuration"}},{"kind":"Field","name":{"kind":"Name","value":"pricingModel"}},{"kind":"Field","name":{"kind":"Name","value":"servicePillar"}},{"kind":"Field","name":{"kind":"Name","value":"showOnMainSite"}},{"kind":"Field","name":{"kind":"Name","value":"targetClient"}},{"kind":"Field","name":{"kind":"Name","value":"purchaseMode"}},{"kind":"Field","name":{"kind":"Name","value":"chargeAmount"}},{"kind":"Field","name":{"kind":"Name","value":"rateType"}},{"kind":"Field","name":{"kind":"Name","value":"section"}},{"kind":"Field","name":{"kind":"Name","value":"sortOrder"}},{"kind":"Field","name":{"kind":"Name","value":"previewUrl"}},{"kind":"Field","name":{"kind":"Name","value":"includes"}},{"kind":"Field","name":{"kind":"Name","value":"isAddOn"}},{"kind":"Field","name":{"kind":"Name","value":"tiers"}}]}}]}}]} as unknown as DocumentNode<ListAllServicesQuery, ListAllServicesQueryVariables>;
export const ListMainSiteServicesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"listMainSiteServices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"listMainSiteServices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"isActive"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"price"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"estimatedDuration"}},{"kind":"Field","name":{"kind":"Name","value":"pricingModel"}},{"kind":"Field","name":{"kind":"Name","value":"servicePillar"}},{"kind":"Field","name":{"kind":"Name","value":"showOnMainSite"}},{"kind":"Field","name":{"kind":"Name","value":"targetClient"}},{"kind":"Field","name":{"kind":"Name","value":"purchaseMode"}},{"kind":"Field","name":{"kind":"Name","value":"chargeAmount"}},{"kind":"Field","name":{"kind":"Name","value":"rateType"}},{"kind":"Field","name":{"kind":"Name","value":"section"}},{"kind":"Field","name":{"kind":"Name","value":"sortOrder"}},{"kind":"Field","name":{"kind":"Name","value":"previewUrl"}},{"kind":"Field","name":{"kind":"Name","value":"includes"}},{"kind":"Field","name":{"kind":"Name","value":"isAddOn"}},{"kind":"Field","name":{"kind":"Name","value":"tiers"}}]}}]}}]} as unknown as DocumentNode<ListMainSiteServicesQuery, ListMainSiteServicesQueryVariables>;