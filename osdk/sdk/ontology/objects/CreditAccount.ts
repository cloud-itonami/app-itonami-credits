import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StablecoinIssuance } from './StablecoinIssuance.js';
import type { SiweSession } from './SiweSession.js';
import type { CreditRoute } from './CreditRoute.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CreditAccount {
  export type PropertyKeys =
    | 'accountOpenedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isBlacklisted'
    | 'issuedBalance'
    | 'lockedBalance'
    | 'updatedAt'
    | 'validationDigest'
    | 'walletAddress';

  export interface Links {
    readonly issuances: StablecoinIssuance.ObjectSet;
    readonly route: $SingleLinkAccessor<CreditRoute>;
    readonly session: $SingleLinkAccessor<SiweSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccountOpenedAt'
     */
    readonly accountOpenedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsBlacklisted'
     */
    readonly isBlacklisted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedBalance'
     */
    readonly issuedBalance: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LockedBalance'
     */
    readonly lockedBalance: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WalletAddress'
     */
    readonly walletAddress: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CreditAccount, CreditAccount.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CreditAccount.Props = keyof CreditAccount.Props,
  > = $Osdk.Instance<CreditAccount, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CreditAccount.Props = keyof CreditAccount.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CreditAccount extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CreditAccount';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CreditAccount.ObjectSet;
    props: CreditAccount.Props;
    linksType: CreditAccount.Links;
    strictProps: CreditAccount.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CreditAccount';
    description: "A stablecoin-backed credit account tracked on the Itonami ledger, representing a wallet holder's issued balance.";
    displayName: 'Credit Account';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      issuances: $ObjectMetadata.Link<StablecoinIssuance, true>;
      route: $ObjectMetadata.Link<CreditRoute, false>;
      session: $ObjectMetadata.Link<SiweSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccountOpenedAt'
       */
      accountOpenedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBlacklisted'
       */
      isBlacklisted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedBalance'
       */
      issuedBalance: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LockedBalance'
       */
      lockedBalance: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WalletAddress'
       */
      walletAddress: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CreditAccount';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CreditAccount = {
  type: 'object',
  apiName: 'CreditAccount',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CreditAccount',
  },
} satisfies CreditAccount & { internalDoNotUseMetadata: { rid: string } } as CreditAccount;
