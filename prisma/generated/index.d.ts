
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Reports
 * 
 */
export type Reports = $Result.DefaultSelection<Prisma.$ReportsPayload>
/**
 * Model Codes
 * 
 */
export type Codes = $Result.DefaultSelection<Prisma.$CodesPayload>
/**
 * Model ProductTemplate
 * 
 */
export type ProductTemplate = $Result.DefaultSelection<Prisma.$ProductTemplatePayload>
/**
 * Model Certificate
 * 
 */
export type Certificate = $Result.DefaultSelection<Prisma.$CertificatePayload>
/**
 * Model ShipmentTask
 * 
 */
export type ShipmentTask = $Result.DefaultSelection<Prisma.$ShipmentTaskPayload>
/**
 * Model ShipmentProduct
 * 
 */
export type ShipmentProduct = $Result.DefaultSelection<Prisma.$ShipmentProductPayload>
/**
 * Model ShipmentScan
 * 
 */
export type ShipmentScan = $Result.DefaultSelection<Prisma.$ShipmentScanPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const CodeStatus: {
  IN_STOCK: 'IN_STOCK',
  DAMAGED: 'DAMAGED',
  RESERVE: 'RESERVE',
  SHIPPED: 'SHIPPED'
};

export type CodeStatus = (typeof CodeStatus)[keyof typeof CodeStatus]


export const ReportStatus: {
  IN_STOCK: 'IN_STOCK',
  RESERVE: 'RESERVE',
  SHIPPED: 'SHIPPED'
};

export type ReportStatus = (typeof ReportStatus)[keyof typeof ReportStatus]


export const Currency: {
  EUR: 'EUR',
  USD: 'USD',
  RUB: 'RUB',
  BYN: 'BYN'
};

export type Currency = (typeof Currency)[keyof typeof Currency]


export const CollectStatus: {
  NOT_COLLECTED: 'NOT_COLLECTED',
  IN_PROGRESS: 'IN_PROGRESS',
  COLLECTED: 'COLLECTED'
};

export type CollectStatus = (typeof CollectStatus)[keyof typeof CollectStatus]


export const ShipStatus: {
  FORMING: 'FORMING',
  SENT_TO_PORTAL: 'SENT_TO_PORTAL',
  SHIPPED: 'SHIPPED'
};

export type ShipStatus = (typeof ShipStatus)[keyof typeof ShipStatus]

}

export type CodeStatus = $Enums.CodeStatus

export const CodeStatus: typeof $Enums.CodeStatus

export type ReportStatus = $Enums.ReportStatus

export const ReportStatus: typeof $Enums.ReportStatus

export type Currency = $Enums.Currency

export const Currency: typeof $Enums.Currency

export type CollectStatus = $Enums.CollectStatus

export const CollectStatus: typeof $Enums.CollectStatus

export type ShipStatus = $Enums.ShipStatus

export const ShipStatus: typeof $Enums.ShipStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Reports
 * const reports = await prisma.reports.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Reports
   * const reports = await prisma.reports.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.reports`: Exposes CRUD operations for the **Reports** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reports
    * const reports = await prisma.reports.findMany()
    * ```
    */
  get reports(): Prisma.ReportsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.codes`: Exposes CRUD operations for the **Codes** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Codes
    * const codes = await prisma.codes.findMany()
    * ```
    */
  get codes(): Prisma.CodesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.productTemplate`: Exposes CRUD operations for the **ProductTemplate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProductTemplates
    * const productTemplates = await prisma.productTemplate.findMany()
    * ```
    */
  get productTemplate(): Prisma.ProductTemplateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.certificate`: Exposes CRUD operations for the **Certificate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Certificates
    * const certificates = await prisma.certificate.findMany()
    * ```
    */
  get certificate(): Prisma.CertificateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.shipmentTask`: Exposes CRUD operations for the **ShipmentTask** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ShipmentTasks
    * const shipmentTasks = await prisma.shipmentTask.findMany()
    * ```
    */
  get shipmentTask(): Prisma.ShipmentTaskDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.shipmentProduct`: Exposes CRUD operations for the **ShipmentProduct** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ShipmentProducts
    * const shipmentProducts = await prisma.shipmentProduct.findMany()
    * ```
    */
  get shipmentProduct(): Prisma.ShipmentProductDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.shipmentScan`: Exposes CRUD operations for the **ShipmentScan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ShipmentScans
    * const shipmentScans = await prisma.shipmentScan.findMany()
    * ```
    */
  get shipmentScan(): Prisma.ShipmentScanDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.16.2
   * Query Engine version: 1c57fdcd7e44b29b9313256c76699e91c3ac3c43
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Reports: 'Reports',
    Codes: 'Codes',
    ProductTemplate: 'ProductTemplate',
    Certificate: 'Certificate',
    ShipmentTask: 'ShipmentTask',
    ShipmentProduct: 'ShipmentProduct',
    ShipmentScan: 'ShipmentScan'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "reports" | "codes" | "productTemplate" | "certificate" | "shipmentTask" | "shipmentProduct" | "shipmentScan"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Reports: {
        payload: Prisma.$ReportsPayload<ExtArgs>
        fields: Prisma.ReportsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReportsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReportsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          findFirst: {
            args: Prisma.ReportsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReportsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          findMany: {
            args: Prisma.ReportsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>[]
          }
          create: {
            args: Prisma.ReportsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          createMany: {
            args: Prisma.ReportsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReportsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>[]
          }
          delete: {
            args: Prisma.ReportsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          update: {
            args: Prisma.ReportsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          deleteMany: {
            args: Prisma.ReportsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReportsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ReportsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>[]
          }
          upsert: {
            args: Prisma.ReportsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportsPayload>
          }
          aggregate: {
            args: Prisma.ReportsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReports>
          }
          groupBy: {
            args: Prisma.ReportsGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReportsGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReportsCountArgs<ExtArgs>
            result: $Utils.Optional<ReportsCountAggregateOutputType> | number
          }
        }
      }
      Codes: {
        payload: Prisma.$CodesPayload<ExtArgs>
        fields: Prisma.CodesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CodesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CodesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          findFirst: {
            args: Prisma.CodesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CodesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          findMany: {
            args: Prisma.CodesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>[]
          }
          create: {
            args: Prisma.CodesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          createMany: {
            args: Prisma.CodesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CodesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>[]
          }
          delete: {
            args: Prisma.CodesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          update: {
            args: Prisma.CodesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          deleteMany: {
            args: Prisma.CodesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CodesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CodesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>[]
          }
          upsert: {
            args: Prisma.CodesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CodesPayload>
          }
          aggregate: {
            args: Prisma.CodesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCodes>
          }
          groupBy: {
            args: Prisma.CodesGroupByArgs<ExtArgs>
            result: $Utils.Optional<CodesGroupByOutputType>[]
          }
          count: {
            args: Prisma.CodesCountArgs<ExtArgs>
            result: $Utils.Optional<CodesCountAggregateOutputType> | number
          }
        }
      }
      ProductTemplate: {
        payload: Prisma.$ProductTemplatePayload<ExtArgs>
        fields: Prisma.ProductTemplateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProductTemplateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTemplatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProductTemplateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTemplatePayload>
          }
          findFirst: {
            args: Prisma.ProductTemplateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTemplatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProductTemplateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTemplatePayload>
          }
          findMany: {
            args: Prisma.ProductTemplateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTemplatePayload>[]
          }
          create: {
            args: Prisma.ProductTemplateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTemplatePayload>
          }
          createMany: {
            args: Prisma.ProductTemplateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProductTemplateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTemplatePayload>[]
          }
          delete: {
            args: Prisma.ProductTemplateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTemplatePayload>
          }
          update: {
            args: Prisma.ProductTemplateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTemplatePayload>
          }
          deleteMany: {
            args: Prisma.ProductTemplateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProductTemplateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProductTemplateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTemplatePayload>[]
          }
          upsert: {
            args: Prisma.ProductTemplateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProductTemplatePayload>
          }
          aggregate: {
            args: Prisma.ProductTemplateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProductTemplate>
          }
          groupBy: {
            args: Prisma.ProductTemplateGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProductTemplateGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProductTemplateCountArgs<ExtArgs>
            result: $Utils.Optional<ProductTemplateCountAggregateOutputType> | number
          }
        }
      }
      Certificate: {
        payload: Prisma.$CertificatePayload<ExtArgs>
        fields: Prisma.CertificateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CertificateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CertificateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          findFirst: {
            args: Prisma.CertificateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CertificateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          findMany: {
            args: Prisma.CertificateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>[]
          }
          create: {
            args: Prisma.CertificateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          createMany: {
            args: Prisma.CertificateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CertificateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>[]
          }
          delete: {
            args: Prisma.CertificateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          update: {
            args: Prisma.CertificateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          deleteMany: {
            args: Prisma.CertificateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CertificateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CertificateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>[]
          }
          upsert: {
            args: Prisma.CertificateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          aggregate: {
            args: Prisma.CertificateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCertificate>
          }
          groupBy: {
            args: Prisma.CertificateGroupByArgs<ExtArgs>
            result: $Utils.Optional<CertificateGroupByOutputType>[]
          }
          count: {
            args: Prisma.CertificateCountArgs<ExtArgs>
            result: $Utils.Optional<CertificateCountAggregateOutputType> | number
          }
        }
      }
      ShipmentTask: {
        payload: Prisma.$ShipmentTaskPayload<ExtArgs>
        fields: Prisma.ShipmentTaskFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ShipmentTaskFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentTaskPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ShipmentTaskFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentTaskPayload>
          }
          findFirst: {
            args: Prisma.ShipmentTaskFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentTaskPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ShipmentTaskFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentTaskPayload>
          }
          findMany: {
            args: Prisma.ShipmentTaskFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentTaskPayload>[]
          }
          create: {
            args: Prisma.ShipmentTaskCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentTaskPayload>
          }
          createMany: {
            args: Prisma.ShipmentTaskCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ShipmentTaskCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentTaskPayload>[]
          }
          delete: {
            args: Prisma.ShipmentTaskDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentTaskPayload>
          }
          update: {
            args: Prisma.ShipmentTaskUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentTaskPayload>
          }
          deleteMany: {
            args: Prisma.ShipmentTaskDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ShipmentTaskUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ShipmentTaskUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentTaskPayload>[]
          }
          upsert: {
            args: Prisma.ShipmentTaskUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentTaskPayload>
          }
          aggregate: {
            args: Prisma.ShipmentTaskAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateShipmentTask>
          }
          groupBy: {
            args: Prisma.ShipmentTaskGroupByArgs<ExtArgs>
            result: $Utils.Optional<ShipmentTaskGroupByOutputType>[]
          }
          count: {
            args: Prisma.ShipmentTaskCountArgs<ExtArgs>
            result: $Utils.Optional<ShipmentTaskCountAggregateOutputType> | number
          }
        }
      }
      ShipmentProduct: {
        payload: Prisma.$ShipmentProductPayload<ExtArgs>
        fields: Prisma.ShipmentProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ShipmentProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ShipmentProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentProductPayload>
          }
          findFirst: {
            args: Prisma.ShipmentProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ShipmentProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentProductPayload>
          }
          findMany: {
            args: Prisma.ShipmentProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentProductPayload>[]
          }
          create: {
            args: Prisma.ShipmentProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentProductPayload>
          }
          createMany: {
            args: Prisma.ShipmentProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ShipmentProductCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentProductPayload>[]
          }
          delete: {
            args: Prisma.ShipmentProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentProductPayload>
          }
          update: {
            args: Prisma.ShipmentProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentProductPayload>
          }
          deleteMany: {
            args: Prisma.ShipmentProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ShipmentProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ShipmentProductUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentProductPayload>[]
          }
          upsert: {
            args: Prisma.ShipmentProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentProductPayload>
          }
          aggregate: {
            args: Prisma.ShipmentProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateShipmentProduct>
          }
          groupBy: {
            args: Prisma.ShipmentProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<ShipmentProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.ShipmentProductCountArgs<ExtArgs>
            result: $Utils.Optional<ShipmentProductCountAggregateOutputType> | number
          }
        }
      }
      ShipmentScan: {
        payload: Prisma.$ShipmentScanPayload<ExtArgs>
        fields: Prisma.ShipmentScanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ShipmentScanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentScanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ShipmentScanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentScanPayload>
          }
          findFirst: {
            args: Prisma.ShipmentScanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentScanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ShipmentScanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentScanPayload>
          }
          findMany: {
            args: Prisma.ShipmentScanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentScanPayload>[]
          }
          create: {
            args: Prisma.ShipmentScanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentScanPayload>
          }
          createMany: {
            args: Prisma.ShipmentScanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ShipmentScanCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentScanPayload>[]
          }
          delete: {
            args: Prisma.ShipmentScanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentScanPayload>
          }
          update: {
            args: Prisma.ShipmentScanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentScanPayload>
          }
          deleteMany: {
            args: Prisma.ShipmentScanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ShipmentScanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ShipmentScanUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentScanPayload>[]
          }
          upsert: {
            args: Prisma.ShipmentScanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShipmentScanPayload>
          }
          aggregate: {
            args: Prisma.ShipmentScanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateShipmentScan>
          }
          groupBy: {
            args: Prisma.ShipmentScanGroupByArgs<ExtArgs>
            result: $Utils.Optional<ShipmentScanGroupByOutputType>[]
          }
          count: {
            args: Prisma.ShipmentScanCountArgs<ExtArgs>
            result: $Utils.Optional<ShipmentScanCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    reports?: ReportsOmit
    codes?: CodesOmit
    productTemplate?: ProductTemplateOmit
    certificate?: CertificateOmit
    shipmentTask?: ShipmentTaskOmit
    shipmentProduct?: ShipmentProductOmit
    shipmentScan?: ShipmentScanOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ReportsCountOutputType
   */

  export type ReportsCountOutputType = {
    codes: number
  }

  export type ReportsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    codes?: boolean | ReportsCountOutputTypeCountCodesArgs
  }

  // Custom InputTypes
  /**
   * ReportsCountOutputType without action
   */
  export type ReportsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReportsCountOutputType
     */
    select?: ReportsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ReportsCountOutputType without action
   */
  export type ReportsCountOutputTypeCountCodesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CodesWhereInput
  }


  /**
   * Count Type CodesCountOutputType
   */

  export type CodesCountOutputType = {
    scans: number
  }

  export type CodesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scans?: boolean | CodesCountOutputTypeCountScansArgs
  }

  // Custom InputTypes
  /**
   * CodesCountOutputType without action
   */
  export type CodesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CodesCountOutputType
     */
    select?: CodesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CodesCountOutputType without action
   */
  export type CodesCountOutputTypeCountScansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentScanWhereInput
  }


  /**
   * Count Type ProductTemplateCountOutputType
   */

  export type ProductTemplateCountOutputType = {
    certificates: number
    products: number
  }

  export type ProductTemplateCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    certificates?: boolean | ProductTemplateCountOutputTypeCountCertificatesArgs
    products?: boolean | ProductTemplateCountOutputTypeCountProductsArgs
  }

  // Custom InputTypes
  /**
   * ProductTemplateCountOutputType without action
   */
  export type ProductTemplateCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplateCountOutputType
     */
    select?: ProductTemplateCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProductTemplateCountOutputType without action
   */
  export type ProductTemplateCountOutputTypeCountCertificatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CertificateWhereInput
  }

  /**
   * ProductTemplateCountOutputType without action
   */
  export type ProductTemplateCountOutputTypeCountProductsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentProductWhereInput
  }


  /**
   * Count Type ShipmentTaskCountOutputType
   */

  export type ShipmentTaskCountOutputType = {
    products: number
    scans: number
  }

  export type ShipmentTaskCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    products?: boolean | ShipmentTaskCountOutputTypeCountProductsArgs
    scans?: boolean | ShipmentTaskCountOutputTypeCountScansArgs
  }

  // Custom InputTypes
  /**
   * ShipmentTaskCountOutputType without action
   */
  export type ShipmentTaskCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTaskCountOutputType
     */
    select?: ShipmentTaskCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ShipmentTaskCountOutputType without action
   */
  export type ShipmentTaskCountOutputTypeCountProductsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentProductWhereInput
  }

  /**
   * ShipmentTaskCountOutputType without action
   */
  export type ShipmentTaskCountOutputTypeCountScansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentScanWhereInput
  }


  /**
   * Count Type ShipmentProductCountOutputType
   */

  export type ShipmentProductCountOutputType = {
    scans: number
  }

  export type ShipmentProductCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scans?: boolean | ShipmentProductCountOutputTypeCountScansArgs
  }

  // Custom InputTypes
  /**
   * ShipmentProductCountOutputType without action
   */
  export type ShipmentProductCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProductCountOutputType
     */
    select?: ShipmentProductCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ShipmentProductCountOutputType without action
   */
  export type ShipmentProductCountOutputTypeCountScansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentScanWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Reports
   */

  export type AggregateReports = {
    _count: ReportsCountAggregateOutputType | null
    _min: ReportsMinAggregateOutputType | null
    _max: ReportsMaxAggregateOutputType | null
  }

  export type ReportsMinAggregateOutputType = {
    id: string | null
    startDate: Date | null
    endDate: Date | null
    gtin: string | null
    manufactureDate: string | null
    bbd: string | null
    batch: string | null
    name: string | null
    description: string | null
    status: $Enums.ReportStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ReportsMaxAggregateOutputType = {
    id: string | null
    startDate: Date | null
    endDate: Date | null
    gtin: string | null
    manufactureDate: string | null
    bbd: string | null
    batch: string | null
    name: string | null
    description: string | null
    status: $Enums.ReportStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ReportsCountAggregateOutputType = {
    id: number
    startDate: number
    endDate: number
    gtin: number
    manufactureDate: number
    bbd: number
    batch: number
    name: number
    description: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ReportsMinAggregateInputType = {
    id?: true
    startDate?: true
    endDate?: true
    gtin?: true
    manufactureDate?: true
    bbd?: true
    batch?: true
    name?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ReportsMaxAggregateInputType = {
    id?: true
    startDate?: true
    endDate?: true
    gtin?: true
    manufactureDate?: true
    bbd?: true
    batch?: true
    name?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ReportsCountAggregateInputType = {
    id?: true
    startDate?: true
    endDate?: true
    gtin?: true
    manufactureDate?: true
    bbd?: true
    batch?: true
    name?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ReportsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reports to aggregate.
     */
    where?: ReportsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportsOrderByWithRelationInput | ReportsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReportsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Reports
    **/
    _count?: true | ReportsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReportsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReportsMaxAggregateInputType
  }

  export type GetReportsAggregateType<T extends ReportsAggregateArgs> = {
        [P in keyof T & keyof AggregateReports]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReports[P]>
      : GetScalarType<T[P], AggregateReports[P]>
  }




  export type ReportsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReportsWhereInput
    orderBy?: ReportsOrderByWithAggregationInput | ReportsOrderByWithAggregationInput[]
    by: ReportsScalarFieldEnum[] | ReportsScalarFieldEnum
    having?: ReportsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReportsCountAggregateInputType | true
    _min?: ReportsMinAggregateInputType
    _max?: ReportsMaxAggregateInputType
  }

  export type ReportsGroupByOutputType = {
    id: string
    startDate: Date
    endDate: Date
    gtin: string
    manufactureDate: string
    bbd: string
    batch: string
    name: string
    description: string
    status: $Enums.ReportStatus
    createdAt: Date
    updatedAt: Date
    _count: ReportsCountAggregateOutputType | null
    _min: ReportsMinAggregateOutputType | null
    _max: ReportsMaxAggregateOutputType | null
  }

  type GetReportsGroupByPayload<T extends ReportsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReportsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReportsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReportsGroupByOutputType[P]>
            : GetScalarType<T[P], ReportsGroupByOutputType[P]>
        }
      >
    >


  export type ReportsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    startDate?: boolean
    endDate?: boolean
    gtin?: boolean
    manufactureDate?: boolean
    bbd?: boolean
    batch?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    codes?: boolean | Reports$codesArgs<ExtArgs>
    _count?: boolean | ReportsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reports"]>

  export type ReportsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    startDate?: boolean
    endDate?: boolean
    gtin?: boolean
    manufactureDate?: boolean
    bbd?: boolean
    batch?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["reports"]>

  export type ReportsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    startDate?: boolean
    endDate?: boolean
    gtin?: boolean
    manufactureDate?: boolean
    bbd?: boolean
    batch?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["reports"]>

  export type ReportsSelectScalar = {
    id?: boolean
    startDate?: boolean
    endDate?: boolean
    gtin?: boolean
    manufactureDate?: boolean
    bbd?: boolean
    batch?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ReportsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "startDate" | "endDate" | "gtin" | "manufactureDate" | "bbd" | "batch" | "name" | "description" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["reports"]>
  export type ReportsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    codes?: boolean | Reports$codesArgs<ExtArgs>
    _count?: boolean | ReportsCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ReportsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ReportsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ReportsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Reports"
    objects: {
      codes: Prisma.$CodesPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      startDate: Date
      endDate: Date
      gtin: string
      manufactureDate: string
      bbd: string
      batch: string
      name: string
      description: string
      status: $Enums.ReportStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["reports"]>
    composites: {}
  }

  type ReportsGetPayload<S extends boolean | null | undefined | ReportsDefaultArgs> = $Result.GetResult<Prisma.$ReportsPayload, S>

  type ReportsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ReportsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReportsCountAggregateInputType | true
    }

  export interface ReportsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Reports'], meta: { name: 'Reports' } }
    /**
     * Find zero or one Reports that matches the filter.
     * @param {ReportsFindUniqueArgs} args - Arguments to find a Reports
     * @example
     * // Get one Reports
     * const reports = await prisma.reports.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReportsFindUniqueArgs>(args: SelectSubset<T, ReportsFindUniqueArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Reports that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ReportsFindUniqueOrThrowArgs} args - Arguments to find a Reports
     * @example
     * // Get one Reports
     * const reports = await prisma.reports.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReportsFindUniqueOrThrowArgs>(args: SelectSubset<T, ReportsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsFindFirstArgs} args - Arguments to find a Reports
     * @example
     * // Get one Reports
     * const reports = await prisma.reports.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReportsFindFirstArgs>(args?: SelectSubset<T, ReportsFindFirstArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reports that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsFindFirstOrThrowArgs} args - Arguments to find a Reports
     * @example
     * // Get one Reports
     * const reports = await prisma.reports.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReportsFindFirstOrThrowArgs>(args?: SelectSubset<T, ReportsFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Reports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reports
     * const reports = await prisma.reports.findMany()
     * 
     * // Get first 10 Reports
     * const reports = await prisma.reports.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reportsWithIdOnly = await prisma.reports.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReportsFindManyArgs>(args?: SelectSubset<T, ReportsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Reports.
     * @param {ReportsCreateArgs} args - Arguments to create a Reports.
     * @example
     * // Create one Reports
     * const Reports = await prisma.reports.create({
     *   data: {
     *     // ... data to create a Reports
     *   }
     * })
     * 
     */
    create<T extends ReportsCreateArgs>(args: SelectSubset<T, ReportsCreateArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Reports.
     * @param {ReportsCreateManyArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const reports = await prisma.reports.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReportsCreateManyArgs>(args?: SelectSubset<T, ReportsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Reports and returns the data saved in the database.
     * @param {ReportsCreateManyAndReturnArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const reports = await prisma.reports.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Reports and only return the `id`
     * const reportsWithIdOnly = await prisma.reports.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReportsCreateManyAndReturnArgs>(args?: SelectSubset<T, ReportsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Reports.
     * @param {ReportsDeleteArgs} args - Arguments to delete one Reports.
     * @example
     * // Delete one Reports
     * const Reports = await prisma.reports.delete({
     *   where: {
     *     // ... filter to delete one Reports
     *   }
     * })
     * 
     */
    delete<T extends ReportsDeleteArgs>(args: SelectSubset<T, ReportsDeleteArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Reports.
     * @param {ReportsUpdateArgs} args - Arguments to update one Reports.
     * @example
     * // Update one Reports
     * const reports = await prisma.reports.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReportsUpdateArgs>(args: SelectSubset<T, ReportsUpdateArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Reports.
     * @param {ReportsDeleteManyArgs} args - Arguments to filter Reports to delete.
     * @example
     * // Delete a few Reports
     * const { count } = await prisma.reports.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReportsDeleteManyArgs>(args?: SelectSubset<T, ReportsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reports
     * const reports = await prisma.reports.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReportsUpdateManyArgs>(args: SelectSubset<T, ReportsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reports and returns the data updated in the database.
     * @param {ReportsUpdateManyAndReturnArgs} args - Arguments to update many Reports.
     * @example
     * // Update many Reports
     * const reports = await prisma.reports.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Reports and only return the `id`
     * const reportsWithIdOnly = await prisma.reports.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ReportsUpdateManyAndReturnArgs>(args: SelectSubset<T, ReportsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Reports.
     * @param {ReportsUpsertArgs} args - Arguments to update or create a Reports.
     * @example
     * // Update or create a Reports
     * const reports = await prisma.reports.upsert({
     *   create: {
     *     // ... data to create a Reports
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Reports we want to update
     *   }
     * })
     */
    upsert<T extends ReportsUpsertArgs>(args: SelectSubset<T, ReportsUpsertArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsCountArgs} args - Arguments to filter Reports to count.
     * @example
     * // Count the number of Reports
     * const count = await prisma.reports.count({
     *   where: {
     *     // ... the filter for the Reports we want to count
     *   }
     * })
    **/
    count<T extends ReportsCountArgs>(
      args?: Subset<T, ReportsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReportsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ReportsAggregateArgs>(args: Subset<T, ReportsAggregateArgs>): Prisma.PrismaPromise<GetReportsAggregateType<T>>

    /**
     * Group by Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ReportsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReportsGroupByArgs['orderBy'] }
        : { orderBy?: ReportsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ReportsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReportsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Reports model
   */
  readonly fields: ReportsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Reports.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReportsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    codes<T extends Reports$codesArgs<ExtArgs> = {}>(args?: Subset<T, Reports$codesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Reports model
   */
  interface ReportsFieldRefs {
    readonly id: FieldRef<"Reports", 'String'>
    readonly startDate: FieldRef<"Reports", 'DateTime'>
    readonly endDate: FieldRef<"Reports", 'DateTime'>
    readonly gtin: FieldRef<"Reports", 'String'>
    readonly manufactureDate: FieldRef<"Reports", 'String'>
    readonly bbd: FieldRef<"Reports", 'String'>
    readonly batch: FieldRef<"Reports", 'String'>
    readonly name: FieldRef<"Reports", 'String'>
    readonly description: FieldRef<"Reports", 'String'>
    readonly status: FieldRef<"Reports", 'ReportStatus'>
    readonly createdAt: FieldRef<"Reports", 'DateTime'>
    readonly updatedAt: FieldRef<"Reports", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Reports findUnique
   */
  export type ReportsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where: ReportsWhereUniqueInput
  }

  /**
   * Reports findUniqueOrThrow
   */
  export type ReportsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where: ReportsWhereUniqueInput
  }

  /**
   * Reports findFirst
   */
  export type ReportsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where?: ReportsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportsOrderByWithRelationInput | ReportsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportsScalarFieldEnum | ReportsScalarFieldEnum[]
  }

  /**
   * Reports findFirstOrThrow
   */
  export type ReportsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where?: ReportsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportsOrderByWithRelationInput | ReportsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportsScalarFieldEnum | ReportsScalarFieldEnum[]
  }

  /**
   * Reports findMany
   */
  export type ReportsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where?: ReportsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportsOrderByWithRelationInput | ReportsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Reports.
     */
    cursor?: ReportsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    distinct?: ReportsScalarFieldEnum | ReportsScalarFieldEnum[]
  }

  /**
   * Reports create
   */
  export type ReportsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * The data needed to create a Reports.
     */
    data: XOR<ReportsCreateInput, ReportsUncheckedCreateInput>
  }

  /**
   * Reports createMany
   */
  export type ReportsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Reports.
     */
    data: ReportsCreateManyInput | ReportsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Reports createManyAndReturn
   */
  export type ReportsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * The data used to create many Reports.
     */
    data: ReportsCreateManyInput | ReportsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Reports update
   */
  export type ReportsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * The data needed to update a Reports.
     */
    data: XOR<ReportsUpdateInput, ReportsUncheckedUpdateInput>
    /**
     * Choose, which Reports to update.
     */
    where: ReportsWhereUniqueInput
  }

  /**
   * Reports updateMany
   */
  export type ReportsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Reports.
     */
    data: XOR<ReportsUpdateManyMutationInput, ReportsUncheckedUpdateManyInput>
    /**
     * Filter which Reports to update
     */
    where?: ReportsWhereInput
    /**
     * Limit how many Reports to update.
     */
    limit?: number
  }

  /**
   * Reports updateManyAndReturn
   */
  export type ReportsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * The data used to update Reports.
     */
    data: XOR<ReportsUpdateManyMutationInput, ReportsUncheckedUpdateManyInput>
    /**
     * Filter which Reports to update
     */
    where?: ReportsWhereInput
    /**
     * Limit how many Reports to update.
     */
    limit?: number
  }

  /**
   * Reports upsert
   */
  export type ReportsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * The filter to search for the Reports to update in case it exists.
     */
    where: ReportsWhereUniqueInput
    /**
     * In case the Reports found by the `where` argument doesn't exist, create a new Reports with this data.
     */
    create: XOR<ReportsCreateInput, ReportsUncheckedCreateInput>
    /**
     * In case the Reports was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReportsUpdateInput, ReportsUncheckedUpdateInput>
  }

  /**
   * Reports delete
   */
  export type ReportsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
    /**
     * Filter which Reports to delete.
     */
    where: ReportsWhereUniqueInput
  }

  /**
   * Reports deleteMany
   */
  export type ReportsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reports to delete
     */
    where?: ReportsWhereInput
    /**
     * Limit how many Reports to delete.
     */
    limit?: number
  }

  /**
   * Reports.codes
   */
  export type Reports$codesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    where?: CodesWhereInput
    orderBy?: CodesOrderByWithRelationInput | CodesOrderByWithRelationInput[]
    cursor?: CodesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CodesScalarFieldEnum | CodesScalarFieldEnum[]
  }

  /**
   * Reports without action
   */
  export type ReportsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reports
     */
    select?: ReportsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Reports
     */
    omit?: ReportsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportsInclude<ExtArgs> | null
  }


  /**
   * Model Codes
   */

  export type AggregateCodes = {
    _count: CodesCountAggregateOutputType | null
    _avg: CodesAvgAggregateOutputType | null
    _sum: CodesSumAggregateOutputType | null
    _min: CodesMinAggregateOutputType | null
    _max: CodesMaxAggregateOutputType | null
  }

  export type CodesAvgAggregateOutputType = {
    boxNumber: number | null
    palletNumber: number | null
  }

  export type CodesSumAggregateOutputType = {
    boxNumber: number | null
    palletNumber: number | null
  }

  export type CodesMinAggregateOutputType = {
    id: string | null
    code: string | null
    gtin: string | null
    boxNumber: number | null
    boxLabel: string | null
    palletNumber: number | null
    palletLabel: string | null
    status: $Enums.CodeStatus | null
    reportId: string | null
  }

  export type CodesMaxAggregateOutputType = {
    id: string | null
    code: string | null
    gtin: string | null
    boxNumber: number | null
    boxLabel: string | null
    palletNumber: number | null
    palletLabel: string | null
    status: $Enums.CodeStatus | null
    reportId: string | null
  }

  export type CodesCountAggregateOutputType = {
    id: number
    code: number
    gtin: number
    boxNumber: number
    boxLabel: number
    palletNumber: number
    palletLabel: number
    status: number
    reportId: number
    _all: number
  }


  export type CodesAvgAggregateInputType = {
    boxNumber?: true
    palletNumber?: true
  }

  export type CodesSumAggregateInputType = {
    boxNumber?: true
    palletNumber?: true
  }

  export type CodesMinAggregateInputType = {
    id?: true
    code?: true
    gtin?: true
    boxNumber?: true
    boxLabel?: true
    palletNumber?: true
    palletLabel?: true
    status?: true
    reportId?: true
  }

  export type CodesMaxAggregateInputType = {
    id?: true
    code?: true
    gtin?: true
    boxNumber?: true
    boxLabel?: true
    palletNumber?: true
    palletLabel?: true
    status?: true
    reportId?: true
  }

  export type CodesCountAggregateInputType = {
    id?: true
    code?: true
    gtin?: true
    boxNumber?: true
    boxLabel?: true
    palletNumber?: true
    palletLabel?: true
    status?: true
    reportId?: true
    _all?: true
  }

  export type CodesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Codes to aggregate.
     */
    where?: CodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Codes to fetch.
     */
    orderBy?: CodesOrderByWithRelationInput | CodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Codes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Codes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Codes
    **/
    _count?: true | CodesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CodesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CodesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CodesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CodesMaxAggregateInputType
  }

  export type GetCodesAggregateType<T extends CodesAggregateArgs> = {
        [P in keyof T & keyof AggregateCodes]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCodes[P]>
      : GetScalarType<T[P], AggregateCodes[P]>
  }




  export type CodesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CodesWhereInput
    orderBy?: CodesOrderByWithAggregationInput | CodesOrderByWithAggregationInput[]
    by: CodesScalarFieldEnum[] | CodesScalarFieldEnum
    having?: CodesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CodesCountAggregateInputType | true
    _avg?: CodesAvgAggregateInputType
    _sum?: CodesSumAggregateInputType
    _min?: CodesMinAggregateInputType
    _max?: CodesMaxAggregateInputType
  }

  export type CodesGroupByOutputType = {
    id: string
    code: string
    gtin: string
    boxNumber: number | null
    boxLabel: string | null
    palletNumber: number | null
    palletLabel: string | null
    status: $Enums.CodeStatus
    reportId: string
    _count: CodesCountAggregateOutputType | null
    _avg: CodesAvgAggregateOutputType | null
    _sum: CodesSumAggregateOutputType | null
    _min: CodesMinAggregateOutputType | null
    _max: CodesMaxAggregateOutputType | null
  }

  type GetCodesGroupByPayload<T extends CodesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CodesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CodesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CodesGroupByOutputType[P]>
            : GetScalarType<T[P], CodesGroupByOutputType[P]>
        }
      >
    >


  export type CodesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    gtin?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    scans?: boolean | Codes$scansArgs<ExtArgs>
    _count?: boolean | CodesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["codes"]>

  export type CodesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    gtin?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["codes"]>

  export type CodesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    gtin?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
    report?: boolean | ReportsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["codes"]>

  export type CodesSelectScalar = {
    id?: boolean
    code?: boolean
    gtin?: boolean
    boxNumber?: boolean
    boxLabel?: boolean
    palletNumber?: boolean
    palletLabel?: boolean
    status?: boolean
    reportId?: boolean
  }

  export type CodesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "gtin" | "boxNumber" | "boxLabel" | "palletNumber" | "palletLabel" | "status" | "reportId", ExtArgs["result"]["codes"]>
  export type CodesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
    scans?: boolean | Codes$scansArgs<ExtArgs>
    _count?: boolean | CodesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CodesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
  }
  export type CodesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportsDefaultArgs<ExtArgs>
  }

  export type $CodesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Codes"
    objects: {
      report: Prisma.$ReportsPayload<ExtArgs>
      scans: Prisma.$ShipmentScanPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      gtin: string
      boxNumber: number | null
      boxLabel: string | null
      palletNumber: number | null
      palletLabel: string | null
      status: $Enums.CodeStatus
      reportId: string
    }, ExtArgs["result"]["codes"]>
    composites: {}
  }

  type CodesGetPayload<S extends boolean | null | undefined | CodesDefaultArgs> = $Result.GetResult<Prisma.$CodesPayload, S>

  type CodesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CodesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CodesCountAggregateInputType | true
    }

  export interface CodesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Codes'], meta: { name: 'Codes' } }
    /**
     * Find zero or one Codes that matches the filter.
     * @param {CodesFindUniqueArgs} args - Arguments to find a Codes
     * @example
     * // Get one Codes
     * const codes = await prisma.codes.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CodesFindUniqueArgs>(args: SelectSubset<T, CodesFindUniqueArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Codes that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CodesFindUniqueOrThrowArgs} args - Arguments to find a Codes
     * @example
     * // Get one Codes
     * const codes = await prisma.codes.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CodesFindUniqueOrThrowArgs>(args: SelectSubset<T, CodesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Codes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesFindFirstArgs} args - Arguments to find a Codes
     * @example
     * // Get one Codes
     * const codes = await prisma.codes.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CodesFindFirstArgs>(args?: SelectSubset<T, CodesFindFirstArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Codes that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesFindFirstOrThrowArgs} args - Arguments to find a Codes
     * @example
     * // Get one Codes
     * const codes = await prisma.codes.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CodesFindFirstOrThrowArgs>(args?: SelectSubset<T, CodesFindFirstOrThrowArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Codes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Codes
     * const codes = await prisma.codes.findMany()
     * 
     * // Get first 10 Codes
     * const codes = await prisma.codes.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const codesWithIdOnly = await prisma.codes.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CodesFindManyArgs>(args?: SelectSubset<T, CodesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Codes.
     * @param {CodesCreateArgs} args - Arguments to create a Codes.
     * @example
     * // Create one Codes
     * const Codes = await prisma.codes.create({
     *   data: {
     *     // ... data to create a Codes
     *   }
     * })
     * 
     */
    create<T extends CodesCreateArgs>(args: SelectSubset<T, CodesCreateArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Codes.
     * @param {CodesCreateManyArgs} args - Arguments to create many Codes.
     * @example
     * // Create many Codes
     * const codes = await prisma.codes.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CodesCreateManyArgs>(args?: SelectSubset<T, CodesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Codes and returns the data saved in the database.
     * @param {CodesCreateManyAndReturnArgs} args - Arguments to create many Codes.
     * @example
     * // Create many Codes
     * const codes = await prisma.codes.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Codes and only return the `id`
     * const codesWithIdOnly = await prisma.codes.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CodesCreateManyAndReturnArgs>(args?: SelectSubset<T, CodesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Codes.
     * @param {CodesDeleteArgs} args - Arguments to delete one Codes.
     * @example
     * // Delete one Codes
     * const Codes = await prisma.codes.delete({
     *   where: {
     *     // ... filter to delete one Codes
     *   }
     * })
     * 
     */
    delete<T extends CodesDeleteArgs>(args: SelectSubset<T, CodesDeleteArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Codes.
     * @param {CodesUpdateArgs} args - Arguments to update one Codes.
     * @example
     * // Update one Codes
     * const codes = await prisma.codes.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CodesUpdateArgs>(args: SelectSubset<T, CodesUpdateArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Codes.
     * @param {CodesDeleteManyArgs} args - Arguments to filter Codes to delete.
     * @example
     * // Delete a few Codes
     * const { count } = await prisma.codes.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CodesDeleteManyArgs>(args?: SelectSubset<T, CodesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Codes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Codes
     * const codes = await prisma.codes.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CodesUpdateManyArgs>(args: SelectSubset<T, CodesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Codes and returns the data updated in the database.
     * @param {CodesUpdateManyAndReturnArgs} args - Arguments to update many Codes.
     * @example
     * // Update many Codes
     * const codes = await prisma.codes.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Codes and only return the `id`
     * const codesWithIdOnly = await prisma.codes.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CodesUpdateManyAndReturnArgs>(args: SelectSubset<T, CodesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Codes.
     * @param {CodesUpsertArgs} args - Arguments to update or create a Codes.
     * @example
     * // Update or create a Codes
     * const codes = await prisma.codes.upsert({
     *   create: {
     *     // ... data to create a Codes
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Codes we want to update
     *   }
     * })
     */
    upsert<T extends CodesUpsertArgs>(args: SelectSubset<T, CodesUpsertArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Codes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesCountArgs} args - Arguments to filter Codes to count.
     * @example
     * // Count the number of Codes
     * const count = await prisma.codes.count({
     *   where: {
     *     // ... the filter for the Codes we want to count
     *   }
     * })
    **/
    count<T extends CodesCountArgs>(
      args?: Subset<T, CodesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CodesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Codes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CodesAggregateArgs>(args: Subset<T, CodesAggregateArgs>): Prisma.PrismaPromise<GetCodesAggregateType<T>>

    /**
     * Group by Codes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CodesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CodesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CodesGroupByArgs['orderBy'] }
        : { orderBy?: CodesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CodesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCodesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Codes model
   */
  readonly fields: CodesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Codes.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CodesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    report<T extends ReportsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ReportsDefaultArgs<ExtArgs>>): Prisma__ReportsClient<$Result.GetResult<Prisma.$ReportsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    scans<T extends Codes$scansArgs<ExtArgs> = {}>(args?: Subset<T, Codes$scansArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Codes model
   */
  interface CodesFieldRefs {
    readonly id: FieldRef<"Codes", 'String'>
    readonly code: FieldRef<"Codes", 'String'>
    readonly gtin: FieldRef<"Codes", 'String'>
    readonly boxNumber: FieldRef<"Codes", 'Int'>
    readonly boxLabel: FieldRef<"Codes", 'String'>
    readonly palletNumber: FieldRef<"Codes", 'Int'>
    readonly palletLabel: FieldRef<"Codes", 'String'>
    readonly status: FieldRef<"Codes", 'CodeStatus'>
    readonly reportId: FieldRef<"Codes", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Codes findUnique
   */
  export type CodesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter, which Codes to fetch.
     */
    where: CodesWhereUniqueInput
  }

  /**
   * Codes findUniqueOrThrow
   */
  export type CodesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter, which Codes to fetch.
     */
    where: CodesWhereUniqueInput
  }

  /**
   * Codes findFirst
   */
  export type CodesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter, which Codes to fetch.
     */
    where?: CodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Codes to fetch.
     */
    orderBy?: CodesOrderByWithRelationInput | CodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Codes.
     */
    cursor?: CodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Codes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Codes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Codes.
     */
    distinct?: CodesScalarFieldEnum | CodesScalarFieldEnum[]
  }

  /**
   * Codes findFirstOrThrow
   */
  export type CodesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter, which Codes to fetch.
     */
    where?: CodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Codes to fetch.
     */
    orderBy?: CodesOrderByWithRelationInput | CodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Codes.
     */
    cursor?: CodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Codes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Codes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Codes.
     */
    distinct?: CodesScalarFieldEnum | CodesScalarFieldEnum[]
  }

  /**
   * Codes findMany
   */
  export type CodesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter, which Codes to fetch.
     */
    where?: CodesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Codes to fetch.
     */
    orderBy?: CodesOrderByWithRelationInput | CodesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Codes.
     */
    cursor?: CodesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Codes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Codes.
     */
    skip?: number
    distinct?: CodesScalarFieldEnum | CodesScalarFieldEnum[]
  }

  /**
   * Codes create
   */
  export type CodesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * The data needed to create a Codes.
     */
    data: XOR<CodesCreateInput, CodesUncheckedCreateInput>
  }

  /**
   * Codes createMany
   */
  export type CodesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Codes.
     */
    data: CodesCreateManyInput | CodesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Codes createManyAndReturn
   */
  export type CodesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * The data used to create many Codes.
     */
    data: CodesCreateManyInput | CodesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Codes update
   */
  export type CodesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * The data needed to update a Codes.
     */
    data: XOR<CodesUpdateInput, CodesUncheckedUpdateInput>
    /**
     * Choose, which Codes to update.
     */
    where: CodesWhereUniqueInput
  }

  /**
   * Codes updateMany
   */
  export type CodesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Codes.
     */
    data: XOR<CodesUpdateManyMutationInput, CodesUncheckedUpdateManyInput>
    /**
     * Filter which Codes to update
     */
    where?: CodesWhereInput
    /**
     * Limit how many Codes to update.
     */
    limit?: number
  }

  /**
   * Codes updateManyAndReturn
   */
  export type CodesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * The data used to update Codes.
     */
    data: XOR<CodesUpdateManyMutationInput, CodesUncheckedUpdateManyInput>
    /**
     * Filter which Codes to update
     */
    where?: CodesWhereInput
    /**
     * Limit how many Codes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Codes upsert
   */
  export type CodesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * The filter to search for the Codes to update in case it exists.
     */
    where: CodesWhereUniqueInput
    /**
     * In case the Codes found by the `where` argument doesn't exist, create a new Codes with this data.
     */
    create: XOR<CodesCreateInput, CodesUncheckedCreateInput>
    /**
     * In case the Codes was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CodesUpdateInput, CodesUncheckedUpdateInput>
  }

  /**
   * Codes delete
   */
  export type CodesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
    /**
     * Filter which Codes to delete.
     */
    where: CodesWhereUniqueInput
  }

  /**
   * Codes deleteMany
   */
  export type CodesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Codes to delete
     */
    where?: CodesWhereInput
    /**
     * Limit how many Codes to delete.
     */
    limit?: number
  }

  /**
   * Codes.scans
   */
  export type Codes$scansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    where?: ShipmentScanWhereInput
    orderBy?: ShipmentScanOrderByWithRelationInput | ShipmentScanOrderByWithRelationInput[]
    cursor?: ShipmentScanWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShipmentScanScalarFieldEnum | ShipmentScanScalarFieldEnum[]
  }

  /**
   * Codes without action
   */
  export type CodesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Codes
     */
    select?: CodesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Codes
     */
    omit?: CodesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CodesInclude<ExtArgs> | null
  }


  /**
   * Model ProductTemplate
   */

  export type AggregateProductTemplate = {
    _count: ProductTemplateCountAggregateOutputType | null
    _min: ProductTemplateMinAggregateOutputType | null
    _max: ProductTemplateMaxAggregateOutputType | null
  }

  export type ProductTemplateMinAggregateOutputType = {
    id: string | null
    gtin: string | null
    name: string | null
    description: string | null
    manufactureDate: string | null
    bbd: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductTemplateMaxAggregateOutputType = {
    id: string | null
    gtin: string | null
    name: string | null
    description: string | null
    manufactureDate: string | null
    bbd: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProductTemplateCountAggregateOutputType = {
    id: number
    gtin: number
    name: number
    description: number
    manufactureDate: number
    bbd: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProductTemplateMinAggregateInputType = {
    id?: true
    gtin?: true
    name?: true
    description?: true
    manufactureDate?: true
    bbd?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductTemplateMaxAggregateInputType = {
    id?: true
    gtin?: true
    name?: true
    description?: true
    manufactureDate?: true
    bbd?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProductTemplateCountAggregateInputType = {
    id?: true
    gtin?: true
    name?: true
    description?: true
    manufactureDate?: true
    bbd?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProductTemplateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductTemplate to aggregate.
     */
    where?: ProductTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductTemplates to fetch.
     */
    orderBy?: ProductTemplateOrderByWithRelationInput | ProductTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProductTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProductTemplates
    **/
    _count?: true | ProductTemplateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProductTemplateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProductTemplateMaxAggregateInputType
  }

  export type GetProductTemplateAggregateType<T extends ProductTemplateAggregateArgs> = {
        [P in keyof T & keyof AggregateProductTemplate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProductTemplate[P]>
      : GetScalarType<T[P], AggregateProductTemplate[P]>
  }




  export type ProductTemplateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProductTemplateWhereInput
    orderBy?: ProductTemplateOrderByWithAggregationInput | ProductTemplateOrderByWithAggregationInput[]
    by: ProductTemplateScalarFieldEnum[] | ProductTemplateScalarFieldEnum
    having?: ProductTemplateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProductTemplateCountAggregateInputType | true
    _min?: ProductTemplateMinAggregateInputType
    _max?: ProductTemplateMaxAggregateInputType
  }

  export type ProductTemplateGroupByOutputType = {
    id: string
    gtin: string
    name: string
    description: string | null
    manufactureDate: string | null
    bbd: string | null
    createdAt: Date
    updatedAt: Date
    _count: ProductTemplateCountAggregateOutputType | null
    _min: ProductTemplateMinAggregateOutputType | null
    _max: ProductTemplateMaxAggregateOutputType | null
  }

  type GetProductTemplateGroupByPayload<T extends ProductTemplateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProductTemplateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProductTemplateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProductTemplateGroupByOutputType[P]>
            : GetScalarType<T[P], ProductTemplateGroupByOutputType[P]>
        }
      >
    >


  export type ProductTemplateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    gtin?: boolean
    name?: boolean
    description?: boolean
    manufactureDate?: boolean
    bbd?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    certificates?: boolean | ProductTemplate$certificatesArgs<ExtArgs>
    products?: boolean | ProductTemplate$productsArgs<ExtArgs>
    _count?: boolean | ProductTemplateCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["productTemplate"]>

  export type ProductTemplateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    gtin?: boolean
    name?: boolean
    description?: boolean
    manufactureDate?: boolean
    bbd?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["productTemplate"]>

  export type ProductTemplateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    gtin?: boolean
    name?: boolean
    description?: boolean
    manufactureDate?: boolean
    bbd?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["productTemplate"]>

  export type ProductTemplateSelectScalar = {
    id?: boolean
    gtin?: boolean
    name?: boolean
    description?: boolean
    manufactureDate?: boolean
    bbd?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProductTemplateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "gtin" | "name" | "description" | "manufactureDate" | "bbd" | "createdAt" | "updatedAt", ExtArgs["result"]["productTemplate"]>
  export type ProductTemplateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    certificates?: boolean | ProductTemplate$certificatesArgs<ExtArgs>
    products?: boolean | ProductTemplate$productsArgs<ExtArgs>
    _count?: boolean | ProductTemplateCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ProductTemplateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ProductTemplateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ProductTemplatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProductTemplate"
    objects: {
      certificates: Prisma.$CertificatePayload<ExtArgs>[]
      products: Prisma.$ShipmentProductPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      gtin: string
      name: string
      description: string | null
      manufactureDate: string | null
      bbd: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["productTemplate"]>
    composites: {}
  }

  type ProductTemplateGetPayload<S extends boolean | null | undefined | ProductTemplateDefaultArgs> = $Result.GetResult<Prisma.$ProductTemplatePayload, S>

  type ProductTemplateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProductTemplateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProductTemplateCountAggregateInputType | true
    }

  export interface ProductTemplateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProductTemplate'], meta: { name: 'ProductTemplate' } }
    /**
     * Find zero or one ProductTemplate that matches the filter.
     * @param {ProductTemplateFindUniqueArgs} args - Arguments to find a ProductTemplate
     * @example
     * // Get one ProductTemplate
     * const productTemplate = await prisma.productTemplate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProductTemplateFindUniqueArgs>(args: SelectSubset<T, ProductTemplateFindUniqueArgs<ExtArgs>>): Prisma__ProductTemplateClient<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProductTemplate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProductTemplateFindUniqueOrThrowArgs} args - Arguments to find a ProductTemplate
     * @example
     * // Get one ProductTemplate
     * const productTemplate = await prisma.productTemplate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProductTemplateFindUniqueOrThrowArgs>(args: SelectSubset<T, ProductTemplateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProductTemplateClient<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductTemplate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTemplateFindFirstArgs} args - Arguments to find a ProductTemplate
     * @example
     * // Get one ProductTemplate
     * const productTemplate = await prisma.productTemplate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProductTemplateFindFirstArgs>(args?: SelectSubset<T, ProductTemplateFindFirstArgs<ExtArgs>>): Prisma__ProductTemplateClient<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProductTemplate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTemplateFindFirstOrThrowArgs} args - Arguments to find a ProductTemplate
     * @example
     * // Get one ProductTemplate
     * const productTemplate = await prisma.productTemplate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProductTemplateFindFirstOrThrowArgs>(args?: SelectSubset<T, ProductTemplateFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProductTemplateClient<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProductTemplates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTemplateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProductTemplates
     * const productTemplates = await prisma.productTemplate.findMany()
     * 
     * // Get first 10 ProductTemplates
     * const productTemplates = await prisma.productTemplate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const productTemplateWithIdOnly = await prisma.productTemplate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProductTemplateFindManyArgs>(args?: SelectSubset<T, ProductTemplateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProductTemplate.
     * @param {ProductTemplateCreateArgs} args - Arguments to create a ProductTemplate.
     * @example
     * // Create one ProductTemplate
     * const ProductTemplate = await prisma.productTemplate.create({
     *   data: {
     *     // ... data to create a ProductTemplate
     *   }
     * })
     * 
     */
    create<T extends ProductTemplateCreateArgs>(args: SelectSubset<T, ProductTemplateCreateArgs<ExtArgs>>): Prisma__ProductTemplateClient<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProductTemplates.
     * @param {ProductTemplateCreateManyArgs} args - Arguments to create many ProductTemplates.
     * @example
     * // Create many ProductTemplates
     * const productTemplate = await prisma.productTemplate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProductTemplateCreateManyArgs>(args?: SelectSubset<T, ProductTemplateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProductTemplates and returns the data saved in the database.
     * @param {ProductTemplateCreateManyAndReturnArgs} args - Arguments to create many ProductTemplates.
     * @example
     * // Create many ProductTemplates
     * const productTemplate = await prisma.productTemplate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProductTemplates and only return the `id`
     * const productTemplateWithIdOnly = await prisma.productTemplate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProductTemplateCreateManyAndReturnArgs>(args?: SelectSubset<T, ProductTemplateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProductTemplate.
     * @param {ProductTemplateDeleteArgs} args - Arguments to delete one ProductTemplate.
     * @example
     * // Delete one ProductTemplate
     * const ProductTemplate = await prisma.productTemplate.delete({
     *   where: {
     *     // ... filter to delete one ProductTemplate
     *   }
     * })
     * 
     */
    delete<T extends ProductTemplateDeleteArgs>(args: SelectSubset<T, ProductTemplateDeleteArgs<ExtArgs>>): Prisma__ProductTemplateClient<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProductTemplate.
     * @param {ProductTemplateUpdateArgs} args - Arguments to update one ProductTemplate.
     * @example
     * // Update one ProductTemplate
     * const productTemplate = await prisma.productTemplate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProductTemplateUpdateArgs>(args: SelectSubset<T, ProductTemplateUpdateArgs<ExtArgs>>): Prisma__ProductTemplateClient<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProductTemplates.
     * @param {ProductTemplateDeleteManyArgs} args - Arguments to filter ProductTemplates to delete.
     * @example
     * // Delete a few ProductTemplates
     * const { count } = await prisma.productTemplate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProductTemplateDeleteManyArgs>(args?: SelectSubset<T, ProductTemplateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductTemplates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTemplateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProductTemplates
     * const productTemplate = await prisma.productTemplate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProductTemplateUpdateManyArgs>(args: SelectSubset<T, ProductTemplateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProductTemplates and returns the data updated in the database.
     * @param {ProductTemplateUpdateManyAndReturnArgs} args - Arguments to update many ProductTemplates.
     * @example
     * // Update many ProductTemplates
     * const productTemplate = await prisma.productTemplate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProductTemplates and only return the `id`
     * const productTemplateWithIdOnly = await prisma.productTemplate.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProductTemplateUpdateManyAndReturnArgs>(args: SelectSubset<T, ProductTemplateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProductTemplate.
     * @param {ProductTemplateUpsertArgs} args - Arguments to update or create a ProductTemplate.
     * @example
     * // Update or create a ProductTemplate
     * const productTemplate = await prisma.productTemplate.upsert({
     *   create: {
     *     // ... data to create a ProductTemplate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProductTemplate we want to update
     *   }
     * })
     */
    upsert<T extends ProductTemplateUpsertArgs>(args: SelectSubset<T, ProductTemplateUpsertArgs<ExtArgs>>): Prisma__ProductTemplateClient<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProductTemplates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTemplateCountArgs} args - Arguments to filter ProductTemplates to count.
     * @example
     * // Count the number of ProductTemplates
     * const count = await prisma.productTemplate.count({
     *   where: {
     *     // ... the filter for the ProductTemplates we want to count
     *   }
     * })
    **/
    count<T extends ProductTemplateCountArgs>(
      args?: Subset<T, ProductTemplateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProductTemplateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProductTemplate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTemplateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProductTemplateAggregateArgs>(args: Subset<T, ProductTemplateAggregateArgs>): Prisma.PrismaPromise<GetProductTemplateAggregateType<T>>

    /**
     * Group by ProductTemplate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProductTemplateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProductTemplateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProductTemplateGroupByArgs['orderBy'] }
        : { orderBy?: ProductTemplateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProductTemplateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProductTemplateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProductTemplate model
   */
  readonly fields: ProductTemplateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProductTemplate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProductTemplateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    certificates<T extends ProductTemplate$certificatesArgs<ExtArgs> = {}>(args?: Subset<T, ProductTemplate$certificatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    products<T extends ProductTemplate$productsArgs<ExtArgs> = {}>(args?: Subset<T, ProductTemplate$productsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProductTemplate model
   */
  interface ProductTemplateFieldRefs {
    readonly id: FieldRef<"ProductTemplate", 'String'>
    readonly gtin: FieldRef<"ProductTemplate", 'String'>
    readonly name: FieldRef<"ProductTemplate", 'String'>
    readonly description: FieldRef<"ProductTemplate", 'String'>
    readonly manufactureDate: FieldRef<"ProductTemplate", 'String'>
    readonly bbd: FieldRef<"ProductTemplate", 'String'>
    readonly createdAt: FieldRef<"ProductTemplate", 'DateTime'>
    readonly updatedAt: FieldRef<"ProductTemplate", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProductTemplate findUnique
   */
  export type ProductTemplateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTemplateInclude<ExtArgs> | null
    /**
     * Filter, which ProductTemplate to fetch.
     */
    where: ProductTemplateWhereUniqueInput
  }

  /**
   * ProductTemplate findUniqueOrThrow
   */
  export type ProductTemplateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTemplateInclude<ExtArgs> | null
    /**
     * Filter, which ProductTemplate to fetch.
     */
    where: ProductTemplateWhereUniqueInput
  }

  /**
   * ProductTemplate findFirst
   */
  export type ProductTemplateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTemplateInclude<ExtArgs> | null
    /**
     * Filter, which ProductTemplate to fetch.
     */
    where?: ProductTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductTemplates to fetch.
     */
    orderBy?: ProductTemplateOrderByWithRelationInput | ProductTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductTemplates.
     */
    cursor?: ProductTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductTemplates.
     */
    distinct?: ProductTemplateScalarFieldEnum | ProductTemplateScalarFieldEnum[]
  }

  /**
   * ProductTemplate findFirstOrThrow
   */
  export type ProductTemplateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTemplateInclude<ExtArgs> | null
    /**
     * Filter, which ProductTemplate to fetch.
     */
    where?: ProductTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductTemplates to fetch.
     */
    orderBy?: ProductTemplateOrderByWithRelationInput | ProductTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProductTemplates.
     */
    cursor?: ProductTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductTemplates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProductTemplates.
     */
    distinct?: ProductTemplateScalarFieldEnum | ProductTemplateScalarFieldEnum[]
  }

  /**
   * ProductTemplate findMany
   */
  export type ProductTemplateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTemplateInclude<ExtArgs> | null
    /**
     * Filter, which ProductTemplates to fetch.
     */
    where?: ProductTemplateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProductTemplates to fetch.
     */
    orderBy?: ProductTemplateOrderByWithRelationInput | ProductTemplateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProductTemplates.
     */
    cursor?: ProductTemplateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProductTemplates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProductTemplates.
     */
    skip?: number
    distinct?: ProductTemplateScalarFieldEnum | ProductTemplateScalarFieldEnum[]
  }

  /**
   * ProductTemplate create
   */
  export type ProductTemplateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTemplateInclude<ExtArgs> | null
    /**
     * The data needed to create a ProductTemplate.
     */
    data: XOR<ProductTemplateCreateInput, ProductTemplateUncheckedCreateInput>
  }

  /**
   * ProductTemplate createMany
   */
  export type ProductTemplateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProductTemplates.
     */
    data: ProductTemplateCreateManyInput | ProductTemplateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductTemplate createManyAndReturn
   */
  export type ProductTemplateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * The data used to create many ProductTemplates.
     */
    data: ProductTemplateCreateManyInput | ProductTemplateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProductTemplate update
   */
  export type ProductTemplateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTemplateInclude<ExtArgs> | null
    /**
     * The data needed to update a ProductTemplate.
     */
    data: XOR<ProductTemplateUpdateInput, ProductTemplateUncheckedUpdateInput>
    /**
     * Choose, which ProductTemplate to update.
     */
    where: ProductTemplateWhereUniqueInput
  }

  /**
   * ProductTemplate updateMany
   */
  export type ProductTemplateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProductTemplates.
     */
    data: XOR<ProductTemplateUpdateManyMutationInput, ProductTemplateUncheckedUpdateManyInput>
    /**
     * Filter which ProductTemplates to update
     */
    where?: ProductTemplateWhereInput
    /**
     * Limit how many ProductTemplates to update.
     */
    limit?: number
  }

  /**
   * ProductTemplate updateManyAndReturn
   */
  export type ProductTemplateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * The data used to update ProductTemplates.
     */
    data: XOR<ProductTemplateUpdateManyMutationInput, ProductTemplateUncheckedUpdateManyInput>
    /**
     * Filter which ProductTemplates to update
     */
    where?: ProductTemplateWhereInput
    /**
     * Limit how many ProductTemplates to update.
     */
    limit?: number
  }

  /**
   * ProductTemplate upsert
   */
  export type ProductTemplateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTemplateInclude<ExtArgs> | null
    /**
     * The filter to search for the ProductTemplate to update in case it exists.
     */
    where: ProductTemplateWhereUniqueInput
    /**
     * In case the ProductTemplate found by the `where` argument doesn't exist, create a new ProductTemplate with this data.
     */
    create: XOR<ProductTemplateCreateInput, ProductTemplateUncheckedCreateInput>
    /**
     * In case the ProductTemplate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProductTemplateUpdateInput, ProductTemplateUncheckedUpdateInput>
  }

  /**
   * ProductTemplate delete
   */
  export type ProductTemplateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTemplateInclude<ExtArgs> | null
    /**
     * Filter which ProductTemplate to delete.
     */
    where: ProductTemplateWhereUniqueInput
  }

  /**
   * ProductTemplate deleteMany
   */
  export type ProductTemplateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProductTemplates to delete
     */
    where?: ProductTemplateWhereInput
    /**
     * Limit how many ProductTemplates to delete.
     */
    limit?: number
  }

  /**
   * ProductTemplate.certificates
   */
  export type ProductTemplate$certificatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    where?: CertificateWhereInput
    orderBy?: CertificateOrderByWithRelationInput | CertificateOrderByWithRelationInput[]
    cursor?: CertificateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CertificateScalarFieldEnum | CertificateScalarFieldEnum[]
  }

  /**
   * ProductTemplate.products
   */
  export type ProductTemplate$productsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
    where?: ShipmentProductWhereInput
    orderBy?: ShipmentProductOrderByWithRelationInput | ShipmentProductOrderByWithRelationInput[]
    cursor?: ShipmentProductWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShipmentProductScalarFieldEnum | ShipmentProductScalarFieldEnum[]
  }

  /**
   * ProductTemplate without action
   */
  export type ProductTemplateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProductTemplate
     */
    select?: ProductTemplateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProductTemplate
     */
    omit?: ProductTemplateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProductTemplateInclude<ExtArgs> | null
  }


  /**
   * Model Certificate
   */

  export type AggregateCertificate = {
    _count: CertificateCountAggregateOutputType | null
    _min: CertificateMinAggregateOutputType | null
    _max: CertificateMaxAggregateOutputType | null
  }

  export type CertificateMinAggregateOutputType = {
    id: string | null
    type: string | null
    number: string | null
    certificateDate: Date | null
    templateId: string | null
  }

  export type CertificateMaxAggregateOutputType = {
    id: string | null
    type: string | null
    number: string | null
    certificateDate: Date | null
    templateId: string | null
  }

  export type CertificateCountAggregateOutputType = {
    id: number
    type: number
    number: number
    certificateDate: number
    templateId: number
    _all: number
  }


  export type CertificateMinAggregateInputType = {
    id?: true
    type?: true
    number?: true
    certificateDate?: true
    templateId?: true
  }

  export type CertificateMaxAggregateInputType = {
    id?: true
    type?: true
    number?: true
    certificateDate?: true
    templateId?: true
  }

  export type CertificateCountAggregateInputType = {
    id?: true
    type?: true
    number?: true
    certificateDate?: true
    templateId?: true
    _all?: true
  }

  export type CertificateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Certificate to aggregate.
     */
    where?: CertificateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Certificates to fetch.
     */
    orderBy?: CertificateOrderByWithRelationInput | CertificateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CertificateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Certificates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Certificates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Certificates
    **/
    _count?: true | CertificateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CertificateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CertificateMaxAggregateInputType
  }

  export type GetCertificateAggregateType<T extends CertificateAggregateArgs> = {
        [P in keyof T & keyof AggregateCertificate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCertificate[P]>
      : GetScalarType<T[P], AggregateCertificate[P]>
  }




  export type CertificateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CertificateWhereInput
    orderBy?: CertificateOrderByWithAggregationInput | CertificateOrderByWithAggregationInput[]
    by: CertificateScalarFieldEnum[] | CertificateScalarFieldEnum
    having?: CertificateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CertificateCountAggregateInputType | true
    _min?: CertificateMinAggregateInputType
    _max?: CertificateMaxAggregateInputType
  }

  export type CertificateGroupByOutputType = {
    id: string
    type: string
    number: string
    certificateDate: Date
    templateId: string
    _count: CertificateCountAggregateOutputType | null
    _min: CertificateMinAggregateOutputType | null
    _max: CertificateMaxAggregateOutputType | null
  }

  type GetCertificateGroupByPayload<T extends CertificateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CertificateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CertificateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CertificateGroupByOutputType[P]>
            : GetScalarType<T[P], CertificateGroupByOutputType[P]>
        }
      >
    >


  export type CertificateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    number?: boolean
    certificateDate?: boolean
    templateId?: boolean
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["certificate"]>

  export type CertificateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    number?: boolean
    certificateDate?: boolean
    templateId?: boolean
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["certificate"]>

  export type CertificateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    type?: boolean
    number?: boolean
    certificateDate?: boolean
    templateId?: boolean
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["certificate"]>

  export type CertificateSelectScalar = {
    id?: boolean
    type?: boolean
    number?: boolean
    certificateDate?: boolean
    templateId?: boolean
  }

  export type CertificateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "type" | "number" | "certificateDate" | "templateId", ExtArgs["result"]["certificate"]>
  export type CertificateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
  }
  export type CertificateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
  }
  export type CertificateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
  }

  export type $CertificatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Certificate"
    objects: {
      template: Prisma.$ProductTemplatePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      type: string
      number: string
      certificateDate: Date
      templateId: string
    }, ExtArgs["result"]["certificate"]>
    composites: {}
  }

  type CertificateGetPayload<S extends boolean | null | undefined | CertificateDefaultArgs> = $Result.GetResult<Prisma.$CertificatePayload, S>

  type CertificateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CertificateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CertificateCountAggregateInputType | true
    }

  export interface CertificateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Certificate'], meta: { name: 'Certificate' } }
    /**
     * Find zero or one Certificate that matches the filter.
     * @param {CertificateFindUniqueArgs} args - Arguments to find a Certificate
     * @example
     * // Get one Certificate
     * const certificate = await prisma.certificate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CertificateFindUniqueArgs>(args: SelectSubset<T, CertificateFindUniqueArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Certificate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CertificateFindUniqueOrThrowArgs} args - Arguments to find a Certificate
     * @example
     * // Get one Certificate
     * const certificate = await prisma.certificate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CertificateFindUniqueOrThrowArgs>(args: SelectSubset<T, CertificateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Certificate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateFindFirstArgs} args - Arguments to find a Certificate
     * @example
     * // Get one Certificate
     * const certificate = await prisma.certificate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CertificateFindFirstArgs>(args?: SelectSubset<T, CertificateFindFirstArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Certificate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateFindFirstOrThrowArgs} args - Arguments to find a Certificate
     * @example
     * // Get one Certificate
     * const certificate = await prisma.certificate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CertificateFindFirstOrThrowArgs>(args?: SelectSubset<T, CertificateFindFirstOrThrowArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Certificates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Certificates
     * const certificates = await prisma.certificate.findMany()
     * 
     * // Get first 10 Certificates
     * const certificates = await prisma.certificate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const certificateWithIdOnly = await prisma.certificate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CertificateFindManyArgs>(args?: SelectSubset<T, CertificateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Certificate.
     * @param {CertificateCreateArgs} args - Arguments to create a Certificate.
     * @example
     * // Create one Certificate
     * const Certificate = await prisma.certificate.create({
     *   data: {
     *     // ... data to create a Certificate
     *   }
     * })
     * 
     */
    create<T extends CertificateCreateArgs>(args: SelectSubset<T, CertificateCreateArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Certificates.
     * @param {CertificateCreateManyArgs} args - Arguments to create many Certificates.
     * @example
     * // Create many Certificates
     * const certificate = await prisma.certificate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CertificateCreateManyArgs>(args?: SelectSubset<T, CertificateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Certificates and returns the data saved in the database.
     * @param {CertificateCreateManyAndReturnArgs} args - Arguments to create many Certificates.
     * @example
     * // Create many Certificates
     * const certificate = await prisma.certificate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Certificates and only return the `id`
     * const certificateWithIdOnly = await prisma.certificate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CertificateCreateManyAndReturnArgs>(args?: SelectSubset<T, CertificateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Certificate.
     * @param {CertificateDeleteArgs} args - Arguments to delete one Certificate.
     * @example
     * // Delete one Certificate
     * const Certificate = await prisma.certificate.delete({
     *   where: {
     *     // ... filter to delete one Certificate
     *   }
     * })
     * 
     */
    delete<T extends CertificateDeleteArgs>(args: SelectSubset<T, CertificateDeleteArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Certificate.
     * @param {CertificateUpdateArgs} args - Arguments to update one Certificate.
     * @example
     * // Update one Certificate
     * const certificate = await prisma.certificate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CertificateUpdateArgs>(args: SelectSubset<T, CertificateUpdateArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Certificates.
     * @param {CertificateDeleteManyArgs} args - Arguments to filter Certificates to delete.
     * @example
     * // Delete a few Certificates
     * const { count } = await prisma.certificate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CertificateDeleteManyArgs>(args?: SelectSubset<T, CertificateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Certificates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Certificates
     * const certificate = await prisma.certificate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CertificateUpdateManyArgs>(args: SelectSubset<T, CertificateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Certificates and returns the data updated in the database.
     * @param {CertificateUpdateManyAndReturnArgs} args - Arguments to update many Certificates.
     * @example
     * // Update many Certificates
     * const certificate = await prisma.certificate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Certificates and only return the `id`
     * const certificateWithIdOnly = await prisma.certificate.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CertificateUpdateManyAndReturnArgs>(args: SelectSubset<T, CertificateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Certificate.
     * @param {CertificateUpsertArgs} args - Arguments to update or create a Certificate.
     * @example
     * // Update or create a Certificate
     * const certificate = await prisma.certificate.upsert({
     *   create: {
     *     // ... data to create a Certificate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Certificate we want to update
     *   }
     * })
     */
    upsert<T extends CertificateUpsertArgs>(args: SelectSubset<T, CertificateUpsertArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Certificates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateCountArgs} args - Arguments to filter Certificates to count.
     * @example
     * // Count the number of Certificates
     * const count = await prisma.certificate.count({
     *   where: {
     *     // ... the filter for the Certificates we want to count
     *   }
     * })
    **/
    count<T extends CertificateCountArgs>(
      args?: Subset<T, CertificateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CertificateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Certificate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CertificateAggregateArgs>(args: Subset<T, CertificateAggregateArgs>): Prisma.PrismaPromise<GetCertificateAggregateType<T>>

    /**
     * Group by Certificate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CertificateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CertificateGroupByArgs['orderBy'] }
        : { orderBy?: CertificateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CertificateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCertificateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Certificate model
   */
  readonly fields: CertificateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Certificate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CertificateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    template<T extends ProductTemplateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductTemplateDefaultArgs<ExtArgs>>): Prisma__ProductTemplateClient<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Certificate model
   */
  interface CertificateFieldRefs {
    readonly id: FieldRef<"Certificate", 'String'>
    readonly type: FieldRef<"Certificate", 'String'>
    readonly number: FieldRef<"Certificate", 'String'>
    readonly certificateDate: FieldRef<"Certificate", 'DateTime'>
    readonly templateId: FieldRef<"Certificate", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Certificate findUnique
   */
  export type CertificateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter, which Certificate to fetch.
     */
    where: CertificateWhereUniqueInput
  }

  /**
   * Certificate findUniqueOrThrow
   */
  export type CertificateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter, which Certificate to fetch.
     */
    where: CertificateWhereUniqueInput
  }

  /**
   * Certificate findFirst
   */
  export type CertificateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter, which Certificate to fetch.
     */
    where?: CertificateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Certificates to fetch.
     */
    orderBy?: CertificateOrderByWithRelationInput | CertificateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Certificates.
     */
    cursor?: CertificateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Certificates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Certificates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Certificates.
     */
    distinct?: CertificateScalarFieldEnum | CertificateScalarFieldEnum[]
  }

  /**
   * Certificate findFirstOrThrow
   */
  export type CertificateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter, which Certificate to fetch.
     */
    where?: CertificateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Certificates to fetch.
     */
    orderBy?: CertificateOrderByWithRelationInput | CertificateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Certificates.
     */
    cursor?: CertificateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Certificates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Certificates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Certificates.
     */
    distinct?: CertificateScalarFieldEnum | CertificateScalarFieldEnum[]
  }

  /**
   * Certificate findMany
   */
  export type CertificateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter, which Certificates to fetch.
     */
    where?: CertificateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Certificates to fetch.
     */
    orderBy?: CertificateOrderByWithRelationInput | CertificateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Certificates.
     */
    cursor?: CertificateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Certificates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Certificates.
     */
    skip?: number
    distinct?: CertificateScalarFieldEnum | CertificateScalarFieldEnum[]
  }

  /**
   * Certificate create
   */
  export type CertificateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * The data needed to create a Certificate.
     */
    data: XOR<CertificateCreateInput, CertificateUncheckedCreateInput>
  }

  /**
   * Certificate createMany
   */
  export type CertificateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Certificates.
     */
    data: CertificateCreateManyInput | CertificateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Certificate createManyAndReturn
   */
  export type CertificateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * The data used to create many Certificates.
     */
    data: CertificateCreateManyInput | CertificateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Certificate update
   */
  export type CertificateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * The data needed to update a Certificate.
     */
    data: XOR<CertificateUpdateInput, CertificateUncheckedUpdateInput>
    /**
     * Choose, which Certificate to update.
     */
    where: CertificateWhereUniqueInput
  }

  /**
   * Certificate updateMany
   */
  export type CertificateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Certificates.
     */
    data: XOR<CertificateUpdateManyMutationInput, CertificateUncheckedUpdateManyInput>
    /**
     * Filter which Certificates to update
     */
    where?: CertificateWhereInput
    /**
     * Limit how many Certificates to update.
     */
    limit?: number
  }

  /**
   * Certificate updateManyAndReturn
   */
  export type CertificateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * The data used to update Certificates.
     */
    data: XOR<CertificateUpdateManyMutationInput, CertificateUncheckedUpdateManyInput>
    /**
     * Filter which Certificates to update
     */
    where?: CertificateWhereInput
    /**
     * Limit how many Certificates to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Certificate upsert
   */
  export type CertificateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * The filter to search for the Certificate to update in case it exists.
     */
    where: CertificateWhereUniqueInput
    /**
     * In case the Certificate found by the `where` argument doesn't exist, create a new Certificate with this data.
     */
    create: XOR<CertificateCreateInput, CertificateUncheckedCreateInput>
    /**
     * In case the Certificate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CertificateUpdateInput, CertificateUncheckedUpdateInput>
  }

  /**
   * Certificate delete
   */
  export type CertificateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter which Certificate to delete.
     */
    where: CertificateWhereUniqueInput
  }

  /**
   * Certificate deleteMany
   */
  export type CertificateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Certificates to delete
     */
    where?: CertificateWhereInput
    /**
     * Limit how many Certificates to delete.
     */
    limit?: number
  }

  /**
   * Certificate without action
   */
  export type CertificateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Certificate
     */
    omit?: CertificateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
  }


  /**
   * Model ShipmentTask
   */

  export type AggregateShipmentTask = {
    _count: ShipmentTaskCountAggregateOutputType | null
    _avg: ShipmentTaskAvgAggregateOutputType | null
    _sum: ShipmentTaskSumAggregateOutputType | null
    _min: ShipmentTaskMinAggregateOutputType | null
    _max: ShipmentTaskMaxAggregateOutputType | null
  }

  export type ShipmentTaskAvgAggregateOutputType = {
    agent: number | null
  }

  export type ShipmentTaskSumAggregateOutputType = {
    agent: number | null
  }

  export type ShipmentTaskMinAggregateOutputType = {
    id: string | null
    group: string | null
    shippingDoc: string | null
    nomerTn: string | null
    country: string | null
    agent: number | null
    contract: string | null
    currency: $Enums.Currency | null
    operationDate: Date | null
    plannedDate: Date | null
    statusCollect: $Enums.CollectStatus | null
    statusShip: $Enums.ShipStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ShipmentTaskMaxAggregateOutputType = {
    id: string | null
    group: string | null
    shippingDoc: string | null
    nomerTn: string | null
    country: string | null
    agent: number | null
    contract: string | null
    currency: $Enums.Currency | null
    operationDate: Date | null
    plannedDate: Date | null
    statusCollect: $Enums.CollectStatus | null
    statusShip: $Enums.ShipStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ShipmentTaskCountAggregateOutputType = {
    id: number
    group: number
    shippingDoc: number
    nomerTn: number
    country: number
    agent: number
    contract: number
    currency: number
    operationDate: number
    plannedDate: number
    statusCollect: number
    statusShip: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ShipmentTaskAvgAggregateInputType = {
    agent?: true
  }

  export type ShipmentTaskSumAggregateInputType = {
    agent?: true
  }

  export type ShipmentTaskMinAggregateInputType = {
    id?: true
    group?: true
    shippingDoc?: true
    nomerTn?: true
    country?: true
    agent?: true
    contract?: true
    currency?: true
    operationDate?: true
    plannedDate?: true
    statusCollect?: true
    statusShip?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ShipmentTaskMaxAggregateInputType = {
    id?: true
    group?: true
    shippingDoc?: true
    nomerTn?: true
    country?: true
    agent?: true
    contract?: true
    currency?: true
    operationDate?: true
    plannedDate?: true
    statusCollect?: true
    statusShip?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ShipmentTaskCountAggregateInputType = {
    id?: true
    group?: true
    shippingDoc?: true
    nomerTn?: true
    country?: true
    agent?: true
    contract?: true
    currency?: true
    operationDate?: true
    plannedDate?: true
    statusCollect?: true
    statusShip?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ShipmentTaskAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShipmentTask to aggregate.
     */
    where?: ShipmentTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentTasks to fetch.
     */
    orderBy?: ShipmentTaskOrderByWithRelationInput | ShipmentTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ShipmentTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ShipmentTasks
    **/
    _count?: true | ShipmentTaskCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ShipmentTaskAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ShipmentTaskSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ShipmentTaskMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ShipmentTaskMaxAggregateInputType
  }

  export type GetShipmentTaskAggregateType<T extends ShipmentTaskAggregateArgs> = {
        [P in keyof T & keyof AggregateShipmentTask]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateShipmentTask[P]>
      : GetScalarType<T[P], AggregateShipmentTask[P]>
  }




  export type ShipmentTaskGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentTaskWhereInput
    orderBy?: ShipmentTaskOrderByWithAggregationInput | ShipmentTaskOrderByWithAggregationInput[]
    by: ShipmentTaskScalarFieldEnum[] | ShipmentTaskScalarFieldEnum
    having?: ShipmentTaskScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ShipmentTaskCountAggregateInputType | true
    _avg?: ShipmentTaskAvgAggregateInputType
    _sum?: ShipmentTaskSumAggregateInputType
    _min?: ShipmentTaskMinAggregateInputType
    _max?: ShipmentTaskMaxAggregateInputType
  }

  export type ShipmentTaskGroupByOutputType = {
    id: string
    group: string
    shippingDoc: string
    nomerTn: string | null
    country: string
    agent: number
    contract: string | null
    currency: $Enums.Currency
    operationDate: Date
    plannedDate: Date | null
    statusCollect: $Enums.CollectStatus
    statusShip: $Enums.ShipStatus
    createdAt: Date
    updatedAt: Date
    _count: ShipmentTaskCountAggregateOutputType | null
    _avg: ShipmentTaskAvgAggregateOutputType | null
    _sum: ShipmentTaskSumAggregateOutputType | null
    _min: ShipmentTaskMinAggregateOutputType | null
    _max: ShipmentTaskMaxAggregateOutputType | null
  }

  type GetShipmentTaskGroupByPayload<T extends ShipmentTaskGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ShipmentTaskGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ShipmentTaskGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ShipmentTaskGroupByOutputType[P]>
            : GetScalarType<T[P], ShipmentTaskGroupByOutputType[P]>
        }
      >
    >


  export type ShipmentTaskSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    group?: boolean
    shippingDoc?: boolean
    nomerTn?: boolean
    country?: boolean
    agent?: boolean
    contract?: boolean
    currency?: boolean
    operationDate?: boolean
    plannedDate?: boolean
    statusCollect?: boolean
    statusShip?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    products?: boolean | ShipmentTask$productsArgs<ExtArgs>
    scans?: boolean | ShipmentTask$scansArgs<ExtArgs>
    _count?: boolean | ShipmentTaskCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipmentTask"]>

  export type ShipmentTaskSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    group?: boolean
    shippingDoc?: boolean
    nomerTn?: boolean
    country?: boolean
    agent?: boolean
    contract?: boolean
    currency?: boolean
    operationDate?: boolean
    plannedDate?: boolean
    statusCollect?: boolean
    statusShip?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["shipmentTask"]>

  export type ShipmentTaskSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    group?: boolean
    shippingDoc?: boolean
    nomerTn?: boolean
    country?: boolean
    agent?: boolean
    contract?: boolean
    currency?: boolean
    operationDate?: boolean
    plannedDate?: boolean
    statusCollect?: boolean
    statusShip?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["shipmentTask"]>

  export type ShipmentTaskSelectScalar = {
    id?: boolean
    group?: boolean
    shippingDoc?: boolean
    nomerTn?: boolean
    country?: boolean
    agent?: boolean
    contract?: boolean
    currency?: boolean
    operationDate?: boolean
    plannedDate?: boolean
    statusCollect?: boolean
    statusShip?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ShipmentTaskOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "group" | "shippingDoc" | "nomerTn" | "country" | "agent" | "contract" | "currency" | "operationDate" | "plannedDate" | "statusCollect" | "statusShip" | "createdAt" | "updatedAt", ExtArgs["result"]["shipmentTask"]>
  export type ShipmentTaskInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    products?: boolean | ShipmentTask$productsArgs<ExtArgs>
    scans?: boolean | ShipmentTask$scansArgs<ExtArgs>
    _count?: boolean | ShipmentTaskCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ShipmentTaskIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ShipmentTaskIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ShipmentTaskPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ShipmentTask"
    objects: {
      products: Prisma.$ShipmentProductPayload<ExtArgs>[]
      scans: Prisma.$ShipmentScanPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      group: string
      shippingDoc: string
      nomerTn: string | null
      country: string
      agent: number
      contract: string | null
      currency: $Enums.Currency
      operationDate: Date
      plannedDate: Date | null
      statusCollect: $Enums.CollectStatus
      statusShip: $Enums.ShipStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["shipmentTask"]>
    composites: {}
  }

  type ShipmentTaskGetPayload<S extends boolean | null | undefined | ShipmentTaskDefaultArgs> = $Result.GetResult<Prisma.$ShipmentTaskPayload, S>

  type ShipmentTaskCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ShipmentTaskFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ShipmentTaskCountAggregateInputType | true
    }

  export interface ShipmentTaskDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ShipmentTask'], meta: { name: 'ShipmentTask' } }
    /**
     * Find zero or one ShipmentTask that matches the filter.
     * @param {ShipmentTaskFindUniqueArgs} args - Arguments to find a ShipmentTask
     * @example
     * // Get one ShipmentTask
     * const shipmentTask = await prisma.shipmentTask.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ShipmentTaskFindUniqueArgs>(args: SelectSubset<T, ShipmentTaskFindUniqueArgs<ExtArgs>>): Prisma__ShipmentTaskClient<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ShipmentTask that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ShipmentTaskFindUniqueOrThrowArgs} args - Arguments to find a ShipmentTask
     * @example
     * // Get one ShipmentTask
     * const shipmentTask = await prisma.shipmentTask.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ShipmentTaskFindUniqueOrThrowArgs>(args: SelectSubset<T, ShipmentTaskFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ShipmentTaskClient<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShipmentTask that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentTaskFindFirstArgs} args - Arguments to find a ShipmentTask
     * @example
     * // Get one ShipmentTask
     * const shipmentTask = await prisma.shipmentTask.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ShipmentTaskFindFirstArgs>(args?: SelectSubset<T, ShipmentTaskFindFirstArgs<ExtArgs>>): Prisma__ShipmentTaskClient<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShipmentTask that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentTaskFindFirstOrThrowArgs} args - Arguments to find a ShipmentTask
     * @example
     * // Get one ShipmentTask
     * const shipmentTask = await prisma.shipmentTask.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ShipmentTaskFindFirstOrThrowArgs>(args?: SelectSubset<T, ShipmentTaskFindFirstOrThrowArgs<ExtArgs>>): Prisma__ShipmentTaskClient<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ShipmentTasks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentTaskFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ShipmentTasks
     * const shipmentTasks = await prisma.shipmentTask.findMany()
     * 
     * // Get first 10 ShipmentTasks
     * const shipmentTasks = await prisma.shipmentTask.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const shipmentTaskWithIdOnly = await prisma.shipmentTask.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ShipmentTaskFindManyArgs>(args?: SelectSubset<T, ShipmentTaskFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ShipmentTask.
     * @param {ShipmentTaskCreateArgs} args - Arguments to create a ShipmentTask.
     * @example
     * // Create one ShipmentTask
     * const ShipmentTask = await prisma.shipmentTask.create({
     *   data: {
     *     // ... data to create a ShipmentTask
     *   }
     * })
     * 
     */
    create<T extends ShipmentTaskCreateArgs>(args: SelectSubset<T, ShipmentTaskCreateArgs<ExtArgs>>): Prisma__ShipmentTaskClient<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ShipmentTasks.
     * @param {ShipmentTaskCreateManyArgs} args - Arguments to create many ShipmentTasks.
     * @example
     * // Create many ShipmentTasks
     * const shipmentTask = await prisma.shipmentTask.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ShipmentTaskCreateManyArgs>(args?: SelectSubset<T, ShipmentTaskCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ShipmentTasks and returns the data saved in the database.
     * @param {ShipmentTaskCreateManyAndReturnArgs} args - Arguments to create many ShipmentTasks.
     * @example
     * // Create many ShipmentTasks
     * const shipmentTask = await prisma.shipmentTask.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ShipmentTasks and only return the `id`
     * const shipmentTaskWithIdOnly = await prisma.shipmentTask.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ShipmentTaskCreateManyAndReturnArgs>(args?: SelectSubset<T, ShipmentTaskCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ShipmentTask.
     * @param {ShipmentTaskDeleteArgs} args - Arguments to delete one ShipmentTask.
     * @example
     * // Delete one ShipmentTask
     * const ShipmentTask = await prisma.shipmentTask.delete({
     *   where: {
     *     // ... filter to delete one ShipmentTask
     *   }
     * })
     * 
     */
    delete<T extends ShipmentTaskDeleteArgs>(args: SelectSubset<T, ShipmentTaskDeleteArgs<ExtArgs>>): Prisma__ShipmentTaskClient<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ShipmentTask.
     * @param {ShipmentTaskUpdateArgs} args - Arguments to update one ShipmentTask.
     * @example
     * // Update one ShipmentTask
     * const shipmentTask = await prisma.shipmentTask.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ShipmentTaskUpdateArgs>(args: SelectSubset<T, ShipmentTaskUpdateArgs<ExtArgs>>): Prisma__ShipmentTaskClient<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ShipmentTasks.
     * @param {ShipmentTaskDeleteManyArgs} args - Arguments to filter ShipmentTasks to delete.
     * @example
     * // Delete a few ShipmentTasks
     * const { count } = await prisma.shipmentTask.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ShipmentTaskDeleteManyArgs>(args?: SelectSubset<T, ShipmentTaskDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShipmentTasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentTaskUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ShipmentTasks
     * const shipmentTask = await prisma.shipmentTask.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ShipmentTaskUpdateManyArgs>(args: SelectSubset<T, ShipmentTaskUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShipmentTasks and returns the data updated in the database.
     * @param {ShipmentTaskUpdateManyAndReturnArgs} args - Arguments to update many ShipmentTasks.
     * @example
     * // Update many ShipmentTasks
     * const shipmentTask = await prisma.shipmentTask.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ShipmentTasks and only return the `id`
     * const shipmentTaskWithIdOnly = await prisma.shipmentTask.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ShipmentTaskUpdateManyAndReturnArgs>(args: SelectSubset<T, ShipmentTaskUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ShipmentTask.
     * @param {ShipmentTaskUpsertArgs} args - Arguments to update or create a ShipmentTask.
     * @example
     * // Update or create a ShipmentTask
     * const shipmentTask = await prisma.shipmentTask.upsert({
     *   create: {
     *     // ... data to create a ShipmentTask
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ShipmentTask we want to update
     *   }
     * })
     */
    upsert<T extends ShipmentTaskUpsertArgs>(args: SelectSubset<T, ShipmentTaskUpsertArgs<ExtArgs>>): Prisma__ShipmentTaskClient<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ShipmentTasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentTaskCountArgs} args - Arguments to filter ShipmentTasks to count.
     * @example
     * // Count the number of ShipmentTasks
     * const count = await prisma.shipmentTask.count({
     *   where: {
     *     // ... the filter for the ShipmentTasks we want to count
     *   }
     * })
    **/
    count<T extends ShipmentTaskCountArgs>(
      args?: Subset<T, ShipmentTaskCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ShipmentTaskCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ShipmentTask.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentTaskAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ShipmentTaskAggregateArgs>(args: Subset<T, ShipmentTaskAggregateArgs>): Prisma.PrismaPromise<GetShipmentTaskAggregateType<T>>

    /**
     * Group by ShipmentTask.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentTaskGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ShipmentTaskGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ShipmentTaskGroupByArgs['orderBy'] }
        : { orderBy?: ShipmentTaskGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ShipmentTaskGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetShipmentTaskGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ShipmentTask model
   */
  readonly fields: ShipmentTaskFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ShipmentTask.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ShipmentTaskClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    products<T extends ShipmentTask$productsArgs<ExtArgs> = {}>(args?: Subset<T, ShipmentTask$productsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    scans<T extends ShipmentTask$scansArgs<ExtArgs> = {}>(args?: Subset<T, ShipmentTask$scansArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ShipmentTask model
   */
  interface ShipmentTaskFieldRefs {
    readonly id: FieldRef<"ShipmentTask", 'String'>
    readonly group: FieldRef<"ShipmentTask", 'String'>
    readonly shippingDoc: FieldRef<"ShipmentTask", 'String'>
    readonly nomerTn: FieldRef<"ShipmentTask", 'String'>
    readonly country: FieldRef<"ShipmentTask", 'String'>
    readonly agent: FieldRef<"ShipmentTask", 'Int'>
    readonly contract: FieldRef<"ShipmentTask", 'String'>
    readonly currency: FieldRef<"ShipmentTask", 'Currency'>
    readonly operationDate: FieldRef<"ShipmentTask", 'DateTime'>
    readonly plannedDate: FieldRef<"ShipmentTask", 'DateTime'>
    readonly statusCollect: FieldRef<"ShipmentTask", 'CollectStatus'>
    readonly statusShip: FieldRef<"ShipmentTask", 'ShipStatus'>
    readonly createdAt: FieldRef<"ShipmentTask", 'DateTime'>
    readonly updatedAt: FieldRef<"ShipmentTask", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ShipmentTask findUnique
   */
  export type ShipmentTaskFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentTaskInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentTask to fetch.
     */
    where: ShipmentTaskWhereUniqueInput
  }

  /**
   * ShipmentTask findUniqueOrThrow
   */
  export type ShipmentTaskFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentTaskInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentTask to fetch.
     */
    where: ShipmentTaskWhereUniqueInput
  }

  /**
   * ShipmentTask findFirst
   */
  export type ShipmentTaskFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentTaskInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentTask to fetch.
     */
    where?: ShipmentTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentTasks to fetch.
     */
    orderBy?: ShipmentTaskOrderByWithRelationInput | ShipmentTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShipmentTasks.
     */
    cursor?: ShipmentTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShipmentTasks.
     */
    distinct?: ShipmentTaskScalarFieldEnum | ShipmentTaskScalarFieldEnum[]
  }

  /**
   * ShipmentTask findFirstOrThrow
   */
  export type ShipmentTaskFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentTaskInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentTask to fetch.
     */
    where?: ShipmentTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentTasks to fetch.
     */
    orderBy?: ShipmentTaskOrderByWithRelationInput | ShipmentTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShipmentTasks.
     */
    cursor?: ShipmentTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShipmentTasks.
     */
    distinct?: ShipmentTaskScalarFieldEnum | ShipmentTaskScalarFieldEnum[]
  }

  /**
   * ShipmentTask findMany
   */
  export type ShipmentTaskFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentTaskInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentTasks to fetch.
     */
    where?: ShipmentTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentTasks to fetch.
     */
    orderBy?: ShipmentTaskOrderByWithRelationInput | ShipmentTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ShipmentTasks.
     */
    cursor?: ShipmentTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentTasks.
     */
    skip?: number
    distinct?: ShipmentTaskScalarFieldEnum | ShipmentTaskScalarFieldEnum[]
  }

  /**
   * ShipmentTask create
   */
  export type ShipmentTaskCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentTaskInclude<ExtArgs> | null
    /**
     * The data needed to create a ShipmentTask.
     */
    data: XOR<ShipmentTaskCreateInput, ShipmentTaskUncheckedCreateInput>
  }

  /**
   * ShipmentTask createMany
   */
  export type ShipmentTaskCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ShipmentTasks.
     */
    data: ShipmentTaskCreateManyInput | ShipmentTaskCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ShipmentTask createManyAndReturn
   */
  export type ShipmentTaskCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * The data used to create many ShipmentTasks.
     */
    data: ShipmentTaskCreateManyInput | ShipmentTaskCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ShipmentTask update
   */
  export type ShipmentTaskUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentTaskInclude<ExtArgs> | null
    /**
     * The data needed to update a ShipmentTask.
     */
    data: XOR<ShipmentTaskUpdateInput, ShipmentTaskUncheckedUpdateInput>
    /**
     * Choose, which ShipmentTask to update.
     */
    where: ShipmentTaskWhereUniqueInput
  }

  /**
   * ShipmentTask updateMany
   */
  export type ShipmentTaskUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ShipmentTasks.
     */
    data: XOR<ShipmentTaskUpdateManyMutationInput, ShipmentTaskUncheckedUpdateManyInput>
    /**
     * Filter which ShipmentTasks to update
     */
    where?: ShipmentTaskWhereInput
    /**
     * Limit how many ShipmentTasks to update.
     */
    limit?: number
  }

  /**
   * ShipmentTask updateManyAndReturn
   */
  export type ShipmentTaskUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * The data used to update ShipmentTasks.
     */
    data: XOR<ShipmentTaskUpdateManyMutationInput, ShipmentTaskUncheckedUpdateManyInput>
    /**
     * Filter which ShipmentTasks to update
     */
    where?: ShipmentTaskWhereInput
    /**
     * Limit how many ShipmentTasks to update.
     */
    limit?: number
  }

  /**
   * ShipmentTask upsert
   */
  export type ShipmentTaskUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentTaskInclude<ExtArgs> | null
    /**
     * The filter to search for the ShipmentTask to update in case it exists.
     */
    where: ShipmentTaskWhereUniqueInput
    /**
     * In case the ShipmentTask found by the `where` argument doesn't exist, create a new ShipmentTask with this data.
     */
    create: XOR<ShipmentTaskCreateInput, ShipmentTaskUncheckedCreateInput>
    /**
     * In case the ShipmentTask was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ShipmentTaskUpdateInput, ShipmentTaskUncheckedUpdateInput>
  }

  /**
   * ShipmentTask delete
   */
  export type ShipmentTaskDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentTaskInclude<ExtArgs> | null
    /**
     * Filter which ShipmentTask to delete.
     */
    where: ShipmentTaskWhereUniqueInput
  }

  /**
   * ShipmentTask deleteMany
   */
  export type ShipmentTaskDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShipmentTasks to delete
     */
    where?: ShipmentTaskWhereInput
    /**
     * Limit how many ShipmentTasks to delete.
     */
    limit?: number
  }

  /**
   * ShipmentTask.products
   */
  export type ShipmentTask$productsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
    where?: ShipmentProductWhereInput
    orderBy?: ShipmentProductOrderByWithRelationInput | ShipmentProductOrderByWithRelationInput[]
    cursor?: ShipmentProductWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShipmentProductScalarFieldEnum | ShipmentProductScalarFieldEnum[]
  }

  /**
   * ShipmentTask.scans
   */
  export type ShipmentTask$scansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    where?: ShipmentScanWhereInput
    orderBy?: ShipmentScanOrderByWithRelationInput | ShipmentScanOrderByWithRelationInput[]
    cursor?: ShipmentScanWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShipmentScanScalarFieldEnum | ShipmentScanScalarFieldEnum[]
  }

  /**
   * ShipmentTask without action
   */
  export type ShipmentTaskDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentTask
     */
    select?: ShipmentTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentTask
     */
    omit?: ShipmentTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentTaskInclude<ExtArgs> | null
  }


  /**
   * Model ShipmentProduct
   */

  export type AggregateShipmentProduct = {
    _count: ShipmentProductCountAggregateOutputType | null
    _avg: ShipmentProductAvgAggregateOutputType | null
    _sum: ShipmentProductSumAggregateOutputType | null
    _min: ShipmentProductMinAggregateOutputType | null
    _max: ShipmentProductMaxAggregateOutputType | null
  }

  export type ShipmentProductAvgAggregateOutputType = {
    cost: number | null
    tax: number | null
    plannedQty: number | null
  }

  export type ShipmentProductSumAggregateOutputType = {
    cost: number | null
    tax: number | null
    plannedQty: number | null
  }

  export type ShipmentProductMinAggregateOutputType = {
    id: string | null
    shipmentId: string | null
    templateId: string | null
    cost: number | null
    tax: number | null
    currency: string | null
    plannedQty: number | null
  }

  export type ShipmentProductMaxAggregateOutputType = {
    id: string | null
    shipmentId: string | null
    templateId: string | null
    cost: number | null
    tax: number | null
    currency: string | null
    plannedQty: number | null
  }

  export type ShipmentProductCountAggregateOutputType = {
    id: number
    shipmentId: number
    templateId: number
    cost: number
    tax: number
    currency: number
    plannedQty: number
    _all: number
  }


  export type ShipmentProductAvgAggregateInputType = {
    cost?: true
    tax?: true
    plannedQty?: true
  }

  export type ShipmentProductSumAggregateInputType = {
    cost?: true
    tax?: true
    plannedQty?: true
  }

  export type ShipmentProductMinAggregateInputType = {
    id?: true
    shipmentId?: true
    templateId?: true
    cost?: true
    tax?: true
    currency?: true
    plannedQty?: true
  }

  export type ShipmentProductMaxAggregateInputType = {
    id?: true
    shipmentId?: true
    templateId?: true
    cost?: true
    tax?: true
    currency?: true
    plannedQty?: true
  }

  export type ShipmentProductCountAggregateInputType = {
    id?: true
    shipmentId?: true
    templateId?: true
    cost?: true
    tax?: true
    currency?: true
    plannedQty?: true
    _all?: true
  }

  export type ShipmentProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShipmentProduct to aggregate.
     */
    where?: ShipmentProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentProducts to fetch.
     */
    orderBy?: ShipmentProductOrderByWithRelationInput | ShipmentProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ShipmentProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ShipmentProducts
    **/
    _count?: true | ShipmentProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ShipmentProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ShipmentProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ShipmentProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ShipmentProductMaxAggregateInputType
  }

  export type GetShipmentProductAggregateType<T extends ShipmentProductAggregateArgs> = {
        [P in keyof T & keyof AggregateShipmentProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateShipmentProduct[P]>
      : GetScalarType<T[P], AggregateShipmentProduct[P]>
  }




  export type ShipmentProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentProductWhereInput
    orderBy?: ShipmentProductOrderByWithAggregationInput | ShipmentProductOrderByWithAggregationInput[]
    by: ShipmentProductScalarFieldEnum[] | ShipmentProductScalarFieldEnum
    having?: ShipmentProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ShipmentProductCountAggregateInputType | true
    _avg?: ShipmentProductAvgAggregateInputType
    _sum?: ShipmentProductSumAggregateInputType
    _min?: ShipmentProductMinAggregateInputType
    _max?: ShipmentProductMaxAggregateInputType
  }

  export type ShipmentProductGroupByOutputType = {
    id: string
    shipmentId: string
    templateId: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
    _count: ShipmentProductCountAggregateOutputType | null
    _avg: ShipmentProductAvgAggregateOutputType | null
    _sum: ShipmentProductSumAggregateOutputType | null
    _min: ShipmentProductMinAggregateOutputType | null
    _max: ShipmentProductMaxAggregateOutputType | null
  }

  type GetShipmentProductGroupByPayload<T extends ShipmentProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ShipmentProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ShipmentProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ShipmentProductGroupByOutputType[P]>
            : GetScalarType<T[P], ShipmentProductGroupByOutputType[P]>
        }
      >
    >


  export type ShipmentProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shipmentId?: boolean
    templateId?: boolean
    cost?: boolean
    tax?: boolean
    currency?: boolean
    plannedQty?: boolean
    shipment?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
    scans?: boolean | ShipmentProduct$scansArgs<ExtArgs>
    _count?: boolean | ShipmentProductCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipmentProduct"]>

  export type ShipmentProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shipmentId?: boolean
    templateId?: boolean
    cost?: boolean
    tax?: boolean
    currency?: boolean
    plannedQty?: boolean
    shipment?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipmentProduct"]>

  export type ShipmentProductSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shipmentId?: boolean
    templateId?: boolean
    cost?: boolean
    tax?: boolean
    currency?: boolean
    plannedQty?: boolean
    shipment?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipmentProduct"]>

  export type ShipmentProductSelectScalar = {
    id?: boolean
    shipmentId?: boolean
    templateId?: boolean
    cost?: boolean
    tax?: boolean
    currency?: boolean
    plannedQty?: boolean
  }

  export type ShipmentProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shipmentId" | "templateId" | "cost" | "tax" | "currency" | "plannedQty", ExtArgs["result"]["shipmentProduct"]>
  export type ShipmentProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shipment?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
    scans?: boolean | ShipmentProduct$scansArgs<ExtArgs>
    _count?: boolean | ShipmentProductCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ShipmentProductIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shipment?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
  }
  export type ShipmentProductIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shipment?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    template?: boolean | ProductTemplateDefaultArgs<ExtArgs>
  }

  export type $ShipmentProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ShipmentProduct"
    objects: {
      shipment: Prisma.$ShipmentTaskPayload<ExtArgs>
      template: Prisma.$ProductTemplatePayload<ExtArgs>
      scans: Prisma.$ShipmentScanPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      shipmentId: string
      templateId: string
      cost: number
      tax: number
      currency: string
      plannedQty: number
    }, ExtArgs["result"]["shipmentProduct"]>
    composites: {}
  }

  type ShipmentProductGetPayload<S extends boolean | null | undefined | ShipmentProductDefaultArgs> = $Result.GetResult<Prisma.$ShipmentProductPayload, S>

  type ShipmentProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ShipmentProductFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ShipmentProductCountAggregateInputType | true
    }

  export interface ShipmentProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ShipmentProduct'], meta: { name: 'ShipmentProduct' } }
    /**
     * Find zero or one ShipmentProduct that matches the filter.
     * @param {ShipmentProductFindUniqueArgs} args - Arguments to find a ShipmentProduct
     * @example
     * // Get one ShipmentProduct
     * const shipmentProduct = await prisma.shipmentProduct.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ShipmentProductFindUniqueArgs>(args: SelectSubset<T, ShipmentProductFindUniqueArgs<ExtArgs>>): Prisma__ShipmentProductClient<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ShipmentProduct that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ShipmentProductFindUniqueOrThrowArgs} args - Arguments to find a ShipmentProduct
     * @example
     * // Get one ShipmentProduct
     * const shipmentProduct = await prisma.shipmentProduct.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ShipmentProductFindUniqueOrThrowArgs>(args: SelectSubset<T, ShipmentProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ShipmentProductClient<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShipmentProduct that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentProductFindFirstArgs} args - Arguments to find a ShipmentProduct
     * @example
     * // Get one ShipmentProduct
     * const shipmentProduct = await prisma.shipmentProduct.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ShipmentProductFindFirstArgs>(args?: SelectSubset<T, ShipmentProductFindFirstArgs<ExtArgs>>): Prisma__ShipmentProductClient<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShipmentProduct that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentProductFindFirstOrThrowArgs} args - Arguments to find a ShipmentProduct
     * @example
     * // Get one ShipmentProduct
     * const shipmentProduct = await prisma.shipmentProduct.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ShipmentProductFindFirstOrThrowArgs>(args?: SelectSubset<T, ShipmentProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__ShipmentProductClient<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ShipmentProducts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ShipmentProducts
     * const shipmentProducts = await prisma.shipmentProduct.findMany()
     * 
     * // Get first 10 ShipmentProducts
     * const shipmentProducts = await prisma.shipmentProduct.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const shipmentProductWithIdOnly = await prisma.shipmentProduct.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ShipmentProductFindManyArgs>(args?: SelectSubset<T, ShipmentProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ShipmentProduct.
     * @param {ShipmentProductCreateArgs} args - Arguments to create a ShipmentProduct.
     * @example
     * // Create one ShipmentProduct
     * const ShipmentProduct = await prisma.shipmentProduct.create({
     *   data: {
     *     // ... data to create a ShipmentProduct
     *   }
     * })
     * 
     */
    create<T extends ShipmentProductCreateArgs>(args: SelectSubset<T, ShipmentProductCreateArgs<ExtArgs>>): Prisma__ShipmentProductClient<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ShipmentProducts.
     * @param {ShipmentProductCreateManyArgs} args - Arguments to create many ShipmentProducts.
     * @example
     * // Create many ShipmentProducts
     * const shipmentProduct = await prisma.shipmentProduct.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ShipmentProductCreateManyArgs>(args?: SelectSubset<T, ShipmentProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ShipmentProducts and returns the data saved in the database.
     * @param {ShipmentProductCreateManyAndReturnArgs} args - Arguments to create many ShipmentProducts.
     * @example
     * // Create many ShipmentProducts
     * const shipmentProduct = await prisma.shipmentProduct.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ShipmentProducts and only return the `id`
     * const shipmentProductWithIdOnly = await prisma.shipmentProduct.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ShipmentProductCreateManyAndReturnArgs>(args?: SelectSubset<T, ShipmentProductCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ShipmentProduct.
     * @param {ShipmentProductDeleteArgs} args - Arguments to delete one ShipmentProduct.
     * @example
     * // Delete one ShipmentProduct
     * const ShipmentProduct = await prisma.shipmentProduct.delete({
     *   where: {
     *     // ... filter to delete one ShipmentProduct
     *   }
     * })
     * 
     */
    delete<T extends ShipmentProductDeleteArgs>(args: SelectSubset<T, ShipmentProductDeleteArgs<ExtArgs>>): Prisma__ShipmentProductClient<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ShipmentProduct.
     * @param {ShipmentProductUpdateArgs} args - Arguments to update one ShipmentProduct.
     * @example
     * // Update one ShipmentProduct
     * const shipmentProduct = await prisma.shipmentProduct.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ShipmentProductUpdateArgs>(args: SelectSubset<T, ShipmentProductUpdateArgs<ExtArgs>>): Prisma__ShipmentProductClient<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ShipmentProducts.
     * @param {ShipmentProductDeleteManyArgs} args - Arguments to filter ShipmentProducts to delete.
     * @example
     * // Delete a few ShipmentProducts
     * const { count } = await prisma.shipmentProduct.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ShipmentProductDeleteManyArgs>(args?: SelectSubset<T, ShipmentProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShipmentProducts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ShipmentProducts
     * const shipmentProduct = await prisma.shipmentProduct.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ShipmentProductUpdateManyArgs>(args: SelectSubset<T, ShipmentProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShipmentProducts and returns the data updated in the database.
     * @param {ShipmentProductUpdateManyAndReturnArgs} args - Arguments to update many ShipmentProducts.
     * @example
     * // Update many ShipmentProducts
     * const shipmentProduct = await prisma.shipmentProduct.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ShipmentProducts and only return the `id`
     * const shipmentProductWithIdOnly = await prisma.shipmentProduct.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ShipmentProductUpdateManyAndReturnArgs>(args: SelectSubset<T, ShipmentProductUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ShipmentProduct.
     * @param {ShipmentProductUpsertArgs} args - Arguments to update or create a ShipmentProduct.
     * @example
     * // Update or create a ShipmentProduct
     * const shipmentProduct = await prisma.shipmentProduct.upsert({
     *   create: {
     *     // ... data to create a ShipmentProduct
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ShipmentProduct we want to update
     *   }
     * })
     */
    upsert<T extends ShipmentProductUpsertArgs>(args: SelectSubset<T, ShipmentProductUpsertArgs<ExtArgs>>): Prisma__ShipmentProductClient<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ShipmentProducts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentProductCountArgs} args - Arguments to filter ShipmentProducts to count.
     * @example
     * // Count the number of ShipmentProducts
     * const count = await prisma.shipmentProduct.count({
     *   where: {
     *     // ... the filter for the ShipmentProducts we want to count
     *   }
     * })
    **/
    count<T extends ShipmentProductCountArgs>(
      args?: Subset<T, ShipmentProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ShipmentProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ShipmentProduct.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ShipmentProductAggregateArgs>(args: Subset<T, ShipmentProductAggregateArgs>): Prisma.PrismaPromise<GetShipmentProductAggregateType<T>>

    /**
     * Group by ShipmentProduct.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentProductGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ShipmentProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ShipmentProductGroupByArgs['orderBy'] }
        : { orderBy?: ShipmentProductGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ShipmentProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetShipmentProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ShipmentProduct model
   */
  readonly fields: ShipmentProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ShipmentProduct.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ShipmentProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    shipment<T extends ShipmentTaskDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ShipmentTaskDefaultArgs<ExtArgs>>): Prisma__ShipmentTaskClient<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    template<T extends ProductTemplateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ProductTemplateDefaultArgs<ExtArgs>>): Prisma__ProductTemplateClient<$Result.GetResult<Prisma.$ProductTemplatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    scans<T extends ShipmentProduct$scansArgs<ExtArgs> = {}>(args?: Subset<T, ShipmentProduct$scansArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ShipmentProduct model
   */
  interface ShipmentProductFieldRefs {
    readonly id: FieldRef<"ShipmentProduct", 'String'>
    readonly shipmentId: FieldRef<"ShipmentProduct", 'String'>
    readonly templateId: FieldRef<"ShipmentProduct", 'String'>
    readonly cost: FieldRef<"ShipmentProduct", 'Float'>
    readonly tax: FieldRef<"ShipmentProduct", 'Float'>
    readonly currency: FieldRef<"ShipmentProduct", 'String'>
    readonly plannedQty: FieldRef<"ShipmentProduct", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ShipmentProduct findUnique
   */
  export type ShipmentProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentProduct to fetch.
     */
    where: ShipmentProductWhereUniqueInput
  }

  /**
   * ShipmentProduct findUniqueOrThrow
   */
  export type ShipmentProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentProduct to fetch.
     */
    where: ShipmentProductWhereUniqueInput
  }

  /**
   * ShipmentProduct findFirst
   */
  export type ShipmentProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentProduct to fetch.
     */
    where?: ShipmentProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentProducts to fetch.
     */
    orderBy?: ShipmentProductOrderByWithRelationInput | ShipmentProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShipmentProducts.
     */
    cursor?: ShipmentProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShipmentProducts.
     */
    distinct?: ShipmentProductScalarFieldEnum | ShipmentProductScalarFieldEnum[]
  }

  /**
   * ShipmentProduct findFirstOrThrow
   */
  export type ShipmentProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentProduct to fetch.
     */
    where?: ShipmentProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentProducts to fetch.
     */
    orderBy?: ShipmentProductOrderByWithRelationInput | ShipmentProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShipmentProducts.
     */
    cursor?: ShipmentProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShipmentProducts.
     */
    distinct?: ShipmentProductScalarFieldEnum | ShipmentProductScalarFieldEnum[]
  }

  /**
   * ShipmentProduct findMany
   */
  export type ShipmentProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentProducts to fetch.
     */
    where?: ShipmentProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentProducts to fetch.
     */
    orderBy?: ShipmentProductOrderByWithRelationInput | ShipmentProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ShipmentProducts.
     */
    cursor?: ShipmentProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentProducts.
     */
    skip?: number
    distinct?: ShipmentProductScalarFieldEnum | ShipmentProductScalarFieldEnum[]
  }

  /**
   * ShipmentProduct create
   */
  export type ShipmentProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
    /**
     * The data needed to create a ShipmentProduct.
     */
    data: XOR<ShipmentProductCreateInput, ShipmentProductUncheckedCreateInput>
  }

  /**
   * ShipmentProduct createMany
   */
  export type ShipmentProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ShipmentProducts.
     */
    data: ShipmentProductCreateManyInput | ShipmentProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ShipmentProduct createManyAndReturn
   */
  export type ShipmentProductCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * The data used to create many ShipmentProducts.
     */
    data: ShipmentProductCreateManyInput | ShipmentProductCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ShipmentProduct update
   */
  export type ShipmentProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
    /**
     * The data needed to update a ShipmentProduct.
     */
    data: XOR<ShipmentProductUpdateInput, ShipmentProductUncheckedUpdateInput>
    /**
     * Choose, which ShipmentProduct to update.
     */
    where: ShipmentProductWhereUniqueInput
  }

  /**
   * ShipmentProduct updateMany
   */
  export type ShipmentProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ShipmentProducts.
     */
    data: XOR<ShipmentProductUpdateManyMutationInput, ShipmentProductUncheckedUpdateManyInput>
    /**
     * Filter which ShipmentProducts to update
     */
    where?: ShipmentProductWhereInput
    /**
     * Limit how many ShipmentProducts to update.
     */
    limit?: number
  }

  /**
   * ShipmentProduct updateManyAndReturn
   */
  export type ShipmentProductUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * The data used to update ShipmentProducts.
     */
    data: XOR<ShipmentProductUpdateManyMutationInput, ShipmentProductUncheckedUpdateManyInput>
    /**
     * Filter which ShipmentProducts to update
     */
    where?: ShipmentProductWhereInput
    /**
     * Limit how many ShipmentProducts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ShipmentProduct upsert
   */
  export type ShipmentProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
    /**
     * The filter to search for the ShipmentProduct to update in case it exists.
     */
    where: ShipmentProductWhereUniqueInput
    /**
     * In case the ShipmentProduct found by the `where` argument doesn't exist, create a new ShipmentProduct with this data.
     */
    create: XOR<ShipmentProductCreateInput, ShipmentProductUncheckedCreateInput>
    /**
     * In case the ShipmentProduct was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ShipmentProductUpdateInput, ShipmentProductUncheckedUpdateInput>
  }

  /**
   * ShipmentProduct delete
   */
  export type ShipmentProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
    /**
     * Filter which ShipmentProduct to delete.
     */
    where: ShipmentProductWhereUniqueInput
  }

  /**
   * ShipmentProduct deleteMany
   */
  export type ShipmentProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShipmentProducts to delete
     */
    where?: ShipmentProductWhereInput
    /**
     * Limit how many ShipmentProducts to delete.
     */
    limit?: number
  }

  /**
   * ShipmentProduct.scans
   */
  export type ShipmentProduct$scansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    where?: ShipmentScanWhereInput
    orderBy?: ShipmentScanOrderByWithRelationInput | ShipmentScanOrderByWithRelationInput[]
    cursor?: ShipmentScanWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShipmentScanScalarFieldEnum | ShipmentScanScalarFieldEnum[]
  }

  /**
   * ShipmentProduct without action
   */
  export type ShipmentProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentProduct
     */
    select?: ShipmentProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentProduct
     */
    omit?: ShipmentProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentProductInclude<ExtArgs> | null
  }


  /**
   * Model ShipmentScan
   */

  export type AggregateShipmentScan = {
    _count: ShipmentScanCountAggregateOutputType | null
    _min: ShipmentScanMinAggregateOutputType | null
    _max: ShipmentScanMaxAggregateOutputType | null
  }

  export type ShipmentScanMinAggregateOutputType = {
    id: string | null
    shipmentTaskId: string | null
    shipmentProductId: string | null
    codeId: string | null
    createdAt: Date | null
    deletedAt: Date | null
  }

  export type ShipmentScanMaxAggregateOutputType = {
    id: string | null
    shipmentTaskId: string | null
    shipmentProductId: string | null
    codeId: string | null
    createdAt: Date | null
    deletedAt: Date | null
  }

  export type ShipmentScanCountAggregateOutputType = {
    id: number
    shipmentTaskId: number
    shipmentProductId: number
    codeId: number
    createdAt: number
    deletedAt: number
    _all: number
  }


  export type ShipmentScanMinAggregateInputType = {
    id?: true
    shipmentTaskId?: true
    shipmentProductId?: true
    codeId?: true
    createdAt?: true
    deletedAt?: true
  }

  export type ShipmentScanMaxAggregateInputType = {
    id?: true
    shipmentTaskId?: true
    shipmentProductId?: true
    codeId?: true
    createdAt?: true
    deletedAt?: true
  }

  export type ShipmentScanCountAggregateInputType = {
    id?: true
    shipmentTaskId?: true
    shipmentProductId?: true
    codeId?: true
    createdAt?: true
    deletedAt?: true
    _all?: true
  }

  export type ShipmentScanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShipmentScan to aggregate.
     */
    where?: ShipmentScanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentScans to fetch.
     */
    orderBy?: ShipmentScanOrderByWithRelationInput | ShipmentScanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ShipmentScanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentScans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentScans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ShipmentScans
    **/
    _count?: true | ShipmentScanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ShipmentScanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ShipmentScanMaxAggregateInputType
  }

  export type GetShipmentScanAggregateType<T extends ShipmentScanAggregateArgs> = {
        [P in keyof T & keyof AggregateShipmentScan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateShipmentScan[P]>
      : GetScalarType<T[P], AggregateShipmentScan[P]>
  }




  export type ShipmentScanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShipmentScanWhereInput
    orderBy?: ShipmentScanOrderByWithAggregationInput | ShipmentScanOrderByWithAggregationInput[]
    by: ShipmentScanScalarFieldEnum[] | ShipmentScanScalarFieldEnum
    having?: ShipmentScanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ShipmentScanCountAggregateInputType | true
    _min?: ShipmentScanMinAggregateInputType
    _max?: ShipmentScanMaxAggregateInputType
  }

  export type ShipmentScanGroupByOutputType = {
    id: string
    shipmentTaskId: string
    shipmentProductId: string
    codeId: string
    createdAt: Date
    deletedAt: Date | null
    _count: ShipmentScanCountAggregateOutputType | null
    _min: ShipmentScanMinAggregateOutputType | null
    _max: ShipmentScanMaxAggregateOutputType | null
  }

  type GetShipmentScanGroupByPayload<T extends ShipmentScanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ShipmentScanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ShipmentScanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ShipmentScanGroupByOutputType[P]>
            : GetScalarType<T[P], ShipmentScanGroupByOutputType[P]>
        }
      >
    >


  export type ShipmentScanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shipmentTaskId?: boolean
    shipmentProductId?: boolean
    codeId?: boolean
    createdAt?: boolean
    deletedAt?: boolean
    shipmentTask?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    shipmentProduct?: boolean | ShipmentProductDefaultArgs<ExtArgs>
    code?: boolean | CodesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipmentScan"]>

  export type ShipmentScanSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shipmentTaskId?: boolean
    shipmentProductId?: boolean
    codeId?: boolean
    createdAt?: boolean
    deletedAt?: boolean
    shipmentTask?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    shipmentProduct?: boolean | ShipmentProductDefaultArgs<ExtArgs>
    code?: boolean | CodesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipmentScan"]>

  export type ShipmentScanSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shipmentTaskId?: boolean
    shipmentProductId?: boolean
    codeId?: boolean
    createdAt?: boolean
    deletedAt?: boolean
    shipmentTask?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    shipmentProduct?: boolean | ShipmentProductDefaultArgs<ExtArgs>
    code?: boolean | CodesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shipmentScan"]>

  export type ShipmentScanSelectScalar = {
    id?: boolean
    shipmentTaskId?: boolean
    shipmentProductId?: boolean
    codeId?: boolean
    createdAt?: boolean
    deletedAt?: boolean
  }

  export type ShipmentScanOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shipmentTaskId" | "shipmentProductId" | "codeId" | "createdAt" | "deletedAt", ExtArgs["result"]["shipmentScan"]>
  export type ShipmentScanInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shipmentTask?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    shipmentProduct?: boolean | ShipmentProductDefaultArgs<ExtArgs>
    code?: boolean | CodesDefaultArgs<ExtArgs>
  }
  export type ShipmentScanIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shipmentTask?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    shipmentProduct?: boolean | ShipmentProductDefaultArgs<ExtArgs>
    code?: boolean | CodesDefaultArgs<ExtArgs>
  }
  export type ShipmentScanIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    shipmentTask?: boolean | ShipmentTaskDefaultArgs<ExtArgs>
    shipmentProduct?: boolean | ShipmentProductDefaultArgs<ExtArgs>
    code?: boolean | CodesDefaultArgs<ExtArgs>
  }

  export type $ShipmentScanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ShipmentScan"
    objects: {
      shipmentTask: Prisma.$ShipmentTaskPayload<ExtArgs>
      shipmentProduct: Prisma.$ShipmentProductPayload<ExtArgs>
      code: Prisma.$CodesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      shipmentTaskId: string
      shipmentProductId: string
      codeId: string
      createdAt: Date
      deletedAt: Date | null
    }, ExtArgs["result"]["shipmentScan"]>
    composites: {}
  }

  type ShipmentScanGetPayload<S extends boolean | null | undefined | ShipmentScanDefaultArgs> = $Result.GetResult<Prisma.$ShipmentScanPayload, S>

  type ShipmentScanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ShipmentScanFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ShipmentScanCountAggregateInputType | true
    }

  export interface ShipmentScanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ShipmentScan'], meta: { name: 'ShipmentScan' } }
    /**
     * Find zero or one ShipmentScan that matches the filter.
     * @param {ShipmentScanFindUniqueArgs} args - Arguments to find a ShipmentScan
     * @example
     * // Get one ShipmentScan
     * const shipmentScan = await prisma.shipmentScan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ShipmentScanFindUniqueArgs>(args: SelectSubset<T, ShipmentScanFindUniqueArgs<ExtArgs>>): Prisma__ShipmentScanClient<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ShipmentScan that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ShipmentScanFindUniqueOrThrowArgs} args - Arguments to find a ShipmentScan
     * @example
     * // Get one ShipmentScan
     * const shipmentScan = await prisma.shipmentScan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ShipmentScanFindUniqueOrThrowArgs>(args: SelectSubset<T, ShipmentScanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ShipmentScanClient<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShipmentScan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentScanFindFirstArgs} args - Arguments to find a ShipmentScan
     * @example
     * // Get one ShipmentScan
     * const shipmentScan = await prisma.shipmentScan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ShipmentScanFindFirstArgs>(args?: SelectSubset<T, ShipmentScanFindFirstArgs<ExtArgs>>): Prisma__ShipmentScanClient<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShipmentScan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentScanFindFirstOrThrowArgs} args - Arguments to find a ShipmentScan
     * @example
     * // Get one ShipmentScan
     * const shipmentScan = await prisma.shipmentScan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ShipmentScanFindFirstOrThrowArgs>(args?: SelectSubset<T, ShipmentScanFindFirstOrThrowArgs<ExtArgs>>): Prisma__ShipmentScanClient<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ShipmentScans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentScanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ShipmentScans
     * const shipmentScans = await prisma.shipmentScan.findMany()
     * 
     * // Get first 10 ShipmentScans
     * const shipmentScans = await prisma.shipmentScan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const shipmentScanWithIdOnly = await prisma.shipmentScan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ShipmentScanFindManyArgs>(args?: SelectSubset<T, ShipmentScanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ShipmentScan.
     * @param {ShipmentScanCreateArgs} args - Arguments to create a ShipmentScan.
     * @example
     * // Create one ShipmentScan
     * const ShipmentScan = await prisma.shipmentScan.create({
     *   data: {
     *     // ... data to create a ShipmentScan
     *   }
     * })
     * 
     */
    create<T extends ShipmentScanCreateArgs>(args: SelectSubset<T, ShipmentScanCreateArgs<ExtArgs>>): Prisma__ShipmentScanClient<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ShipmentScans.
     * @param {ShipmentScanCreateManyArgs} args - Arguments to create many ShipmentScans.
     * @example
     * // Create many ShipmentScans
     * const shipmentScan = await prisma.shipmentScan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ShipmentScanCreateManyArgs>(args?: SelectSubset<T, ShipmentScanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ShipmentScans and returns the data saved in the database.
     * @param {ShipmentScanCreateManyAndReturnArgs} args - Arguments to create many ShipmentScans.
     * @example
     * // Create many ShipmentScans
     * const shipmentScan = await prisma.shipmentScan.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ShipmentScans and only return the `id`
     * const shipmentScanWithIdOnly = await prisma.shipmentScan.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ShipmentScanCreateManyAndReturnArgs>(args?: SelectSubset<T, ShipmentScanCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ShipmentScan.
     * @param {ShipmentScanDeleteArgs} args - Arguments to delete one ShipmentScan.
     * @example
     * // Delete one ShipmentScan
     * const ShipmentScan = await prisma.shipmentScan.delete({
     *   where: {
     *     // ... filter to delete one ShipmentScan
     *   }
     * })
     * 
     */
    delete<T extends ShipmentScanDeleteArgs>(args: SelectSubset<T, ShipmentScanDeleteArgs<ExtArgs>>): Prisma__ShipmentScanClient<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ShipmentScan.
     * @param {ShipmentScanUpdateArgs} args - Arguments to update one ShipmentScan.
     * @example
     * // Update one ShipmentScan
     * const shipmentScan = await prisma.shipmentScan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ShipmentScanUpdateArgs>(args: SelectSubset<T, ShipmentScanUpdateArgs<ExtArgs>>): Prisma__ShipmentScanClient<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ShipmentScans.
     * @param {ShipmentScanDeleteManyArgs} args - Arguments to filter ShipmentScans to delete.
     * @example
     * // Delete a few ShipmentScans
     * const { count } = await prisma.shipmentScan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ShipmentScanDeleteManyArgs>(args?: SelectSubset<T, ShipmentScanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShipmentScans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentScanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ShipmentScans
     * const shipmentScan = await prisma.shipmentScan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ShipmentScanUpdateManyArgs>(args: SelectSubset<T, ShipmentScanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShipmentScans and returns the data updated in the database.
     * @param {ShipmentScanUpdateManyAndReturnArgs} args - Arguments to update many ShipmentScans.
     * @example
     * // Update many ShipmentScans
     * const shipmentScan = await prisma.shipmentScan.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ShipmentScans and only return the `id`
     * const shipmentScanWithIdOnly = await prisma.shipmentScan.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ShipmentScanUpdateManyAndReturnArgs>(args: SelectSubset<T, ShipmentScanUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ShipmentScan.
     * @param {ShipmentScanUpsertArgs} args - Arguments to update or create a ShipmentScan.
     * @example
     * // Update or create a ShipmentScan
     * const shipmentScan = await prisma.shipmentScan.upsert({
     *   create: {
     *     // ... data to create a ShipmentScan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ShipmentScan we want to update
     *   }
     * })
     */
    upsert<T extends ShipmentScanUpsertArgs>(args: SelectSubset<T, ShipmentScanUpsertArgs<ExtArgs>>): Prisma__ShipmentScanClient<$Result.GetResult<Prisma.$ShipmentScanPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ShipmentScans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentScanCountArgs} args - Arguments to filter ShipmentScans to count.
     * @example
     * // Count the number of ShipmentScans
     * const count = await prisma.shipmentScan.count({
     *   where: {
     *     // ... the filter for the ShipmentScans we want to count
     *   }
     * })
    **/
    count<T extends ShipmentScanCountArgs>(
      args?: Subset<T, ShipmentScanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ShipmentScanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ShipmentScan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentScanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ShipmentScanAggregateArgs>(args: Subset<T, ShipmentScanAggregateArgs>): Prisma.PrismaPromise<GetShipmentScanAggregateType<T>>

    /**
     * Group by ShipmentScan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShipmentScanGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ShipmentScanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ShipmentScanGroupByArgs['orderBy'] }
        : { orderBy?: ShipmentScanGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ShipmentScanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetShipmentScanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ShipmentScan model
   */
  readonly fields: ShipmentScanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ShipmentScan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ShipmentScanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    shipmentTask<T extends ShipmentTaskDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ShipmentTaskDefaultArgs<ExtArgs>>): Prisma__ShipmentTaskClient<$Result.GetResult<Prisma.$ShipmentTaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    shipmentProduct<T extends ShipmentProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ShipmentProductDefaultArgs<ExtArgs>>): Prisma__ShipmentProductClient<$Result.GetResult<Prisma.$ShipmentProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    code<T extends CodesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CodesDefaultArgs<ExtArgs>>): Prisma__CodesClient<$Result.GetResult<Prisma.$CodesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ShipmentScan model
   */
  interface ShipmentScanFieldRefs {
    readonly id: FieldRef<"ShipmentScan", 'String'>
    readonly shipmentTaskId: FieldRef<"ShipmentScan", 'String'>
    readonly shipmentProductId: FieldRef<"ShipmentScan", 'String'>
    readonly codeId: FieldRef<"ShipmentScan", 'String'>
    readonly createdAt: FieldRef<"ShipmentScan", 'DateTime'>
    readonly deletedAt: FieldRef<"ShipmentScan", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ShipmentScan findUnique
   */
  export type ShipmentScanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentScan to fetch.
     */
    where: ShipmentScanWhereUniqueInput
  }

  /**
   * ShipmentScan findUniqueOrThrow
   */
  export type ShipmentScanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentScan to fetch.
     */
    where: ShipmentScanWhereUniqueInput
  }

  /**
   * ShipmentScan findFirst
   */
  export type ShipmentScanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentScan to fetch.
     */
    where?: ShipmentScanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentScans to fetch.
     */
    orderBy?: ShipmentScanOrderByWithRelationInput | ShipmentScanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShipmentScans.
     */
    cursor?: ShipmentScanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentScans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentScans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShipmentScans.
     */
    distinct?: ShipmentScanScalarFieldEnum | ShipmentScanScalarFieldEnum[]
  }

  /**
   * ShipmentScan findFirstOrThrow
   */
  export type ShipmentScanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentScan to fetch.
     */
    where?: ShipmentScanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentScans to fetch.
     */
    orderBy?: ShipmentScanOrderByWithRelationInput | ShipmentScanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShipmentScans.
     */
    cursor?: ShipmentScanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentScans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentScans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShipmentScans.
     */
    distinct?: ShipmentScanScalarFieldEnum | ShipmentScanScalarFieldEnum[]
  }

  /**
   * ShipmentScan findMany
   */
  export type ShipmentScanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    /**
     * Filter, which ShipmentScans to fetch.
     */
    where?: ShipmentScanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShipmentScans to fetch.
     */
    orderBy?: ShipmentScanOrderByWithRelationInput | ShipmentScanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ShipmentScans.
     */
    cursor?: ShipmentScanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShipmentScans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShipmentScans.
     */
    skip?: number
    distinct?: ShipmentScanScalarFieldEnum | ShipmentScanScalarFieldEnum[]
  }

  /**
   * ShipmentScan create
   */
  export type ShipmentScanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    /**
     * The data needed to create a ShipmentScan.
     */
    data: XOR<ShipmentScanCreateInput, ShipmentScanUncheckedCreateInput>
  }

  /**
   * ShipmentScan createMany
   */
  export type ShipmentScanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ShipmentScans.
     */
    data: ShipmentScanCreateManyInput | ShipmentScanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ShipmentScan createManyAndReturn
   */
  export type ShipmentScanCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * The data used to create many ShipmentScans.
     */
    data: ShipmentScanCreateManyInput | ShipmentScanCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ShipmentScan update
   */
  export type ShipmentScanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    /**
     * The data needed to update a ShipmentScan.
     */
    data: XOR<ShipmentScanUpdateInput, ShipmentScanUncheckedUpdateInput>
    /**
     * Choose, which ShipmentScan to update.
     */
    where: ShipmentScanWhereUniqueInput
  }

  /**
   * ShipmentScan updateMany
   */
  export type ShipmentScanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ShipmentScans.
     */
    data: XOR<ShipmentScanUpdateManyMutationInput, ShipmentScanUncheckedUpdateManyInput>
    /**
     * Filter which ShipmentScans to update
     */
    where?: ShipmentScanWhereInput
    /**
     * Limit how many ShipmentScans to update.
     */
    limit?: number
  }

  /**
   * ShipmentScan updateManyAndReturn
   */
  export type ShipmentScanUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * The data used to update ShipmentScans.
     */
    data: XOR<ShipmentScanUpdateManyMutationInput, ShipmentScanUncheckedUpdateManyInput>
    /**
     * Filter which ShipmentScans to update
     */
    where?: ShipmentScanWhereInput
    /**
     * Limit how many ShipmentScans to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ShipmentScan upsert
   */
  export type ShipmentScanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    /**
     * The filter to search for the ShipmentScan to update in case it exists.
     */
    where: ShipmentScanWhereUniqueInput
    /**
     * In case the ShipmentScan found by the `where` argument doesn't exist, create a new ShipmentScan with this data.
     */
    create: XOR<ShipmentScanCreateInput, ShipmentScanUncheckedCreateInput>
    /**
     * In case the ShipmentScan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ShipmentScanUpdateInput, ShipmentScanUncheckedUpdateInput>
  }

  /**
   * ShipmentScan delete
   */
  export type ShipmentScanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
    /**
     * Filter which ShipmentScan to delete.
     */
    where: ShipmentScanWhereUniqueInput
  }

  /**
   * ShipmentScan deleteMany
   */
  export type ShipmentScanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShipmentScans to delete
     */
    where?: ShipmentScanWhereInput
    /**
     * Limit how many ShipmentScans to delete.
     */
    limit?: number
  }

  /**
   * ShipmentScan without action
   */
  export type ShipmentScanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShipmentScan
     */
    select?: ShipmentScanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShipmentScan
     */
    omit?: ShipmentScanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShipmentScanInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ReportsScalarFieldEnum: {
    id: 'id',
    startDate: 'startDate',
    endDate: 'endDate',
    gtin: 'gtin',
    manufactureDate: 'manufactureDate',
    bbd: 'bbd',
    batch: 'batch',
    name: 'name',
    description: 'description',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ReportsScalarFieldEnum = (typeof ReportsScalarFieldEnum)[keyof typeof ReportsScalarFieldEnum]


  export const CodesScalarFieldEnum: {
    id: 'id',
    code: 'code',
    gtin: 'gtin',
    boxNumber: 'boxNumber',
    boxLabel: 'boxLabel',
    palletNumber: 'palletNumber',
    palletLabel: 'palletLabel',
    status: 'status',
    reportId: 'reportId'
  };

  export type CodesScalarFieldEnum = (typeof CodesScalarFieldEnum)[keyof typeof CodesScalarFieldEnum]


  export const ProductTemplateScalarFieldEnum: {
    id: 'id',
    gtin: 'gtin',
    name: 'name',
    description: 'description',
    manufactureDate: 'manufactureDate',
    bbd: 'bbd',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProductTemplateScalarFieldEnum = (typeof ProductTemplateScalarFieldEnum)[keyof typeof ProductTemplateScalarFieldEnum]


  export const CertificateScalarFieldEnum: {
    id: 'id',
    type: 'type',
    number: 'number',
    certificateDate: 'certificateDate',
    templateId: 'templateId'
  };

  export type CertificateScalarFieldEnum = (typeof CertificateScalarFieldEnum)[keyof typeof CertificateScalarFieldEnum]


  export const ShipmentTaskScalarFieldEnum: {
    id: 'id',
    group: 'group',
    shippingDoc: 'shippingDoc',
    nomerTn: 'nomerTn',
    country: 'country',
    agent: 'agent',
    contract: 'contract',
    currency: 'currency',
    operationDate: 'operationDate',
    plannedDate: 'plannedDate',
    statusCollect: 'statusCollect',
    statusShip: 'statusShip',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ShipmentTaskScalarFieldEnum = (typeof ShipmentTaskScalarFieldEnum)[keyof typeof ShipmentTaskScalarFieldEnum]


  export const ShipmentProductScalarFieldEnum: {
    id: 'id',
    shipmentId: 'shipmentId',
    templateId: 'templateId',
    cost: 'cost',
    tax: 'tax',
    currency: 'currency',
    plannedQty: 'plannedQty'
  };

  export type ShipmentProductScalarFieldEnum = (typeof ShipmentProductScalarFieldEnum)[keyof typeof ShipmentProductScalarFieldEnum]


  export const ShipmentScanScalarFieldEnum: {
    id: 'id',
    shipmentTaskId: 'shipmentTaskId',
    shipmentProductId: 'shipmentProductId',
    codeId: 'codeId',
    createdAt: 'createdAt',
    deletedAt: 'deletedAt'
  };

  export type ShipmentScanScalarFieldEnum = (typeof ShipmentScanScalarFieldEnum)[keyof typeof ShipmentScanScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'ReportStatus'
   */
  export type EnumReportStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportStatus'>
    


  /**
   * Reference to a field of type 'ReportStatus[]'
   */
  export type ListEnumReportStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'CodeStatus'
   */
  export type EnumCodeStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CodeStatus'>
    


  /**
   * Reference to a field of type 'CodeStatus[]'
   */
  export type ListEnumCodeStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CodeStatus[]'>
    


  /**
   * Reference to a field of type 'Currency'
   */
  export type EnumCurrencyFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Currency'>
    


  /**
   * Reference to a field of type 'Currency[]'
   */
  export type ListEnumCurrencyFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Currency[]'>
    


  /**
   * Reference to a field of type 'CollectStatus'
   */
  export type EnumCollectStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CollectStatus'>
    


  /**
   * Reference to a field of type 'CollectStatus[]'
   */
  export type ListEnumCollectStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'CollectStatus[]'>
    


  /**
   * Reference to a field of type 'ShipStatus'
   */
  export type EnumShipStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ShipStatus'>
    


  /**
   * Reference to a field of type 'ShipStatus[]'
   */
  export type ListEnumShipStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ShipStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ReportsWhereInput = {
    AND?: ReportsWhereInput | ReportsWhereInput[]
    OR?: ReportsWhereInput[]
    NOT?: ReportsWhereInput | ReportsWhereInput[]
    id?: StringFilter<"Reports"> | string
    startDate?: DateTimeFilter<"Reports"> | Date | string
    endDate?: DateTimeFilter<"Reports"> | Date | string
    gtin?: StringFilter<"Reports"> | string
    manufactureDate?: StringFilter<"Reports"> | string
    bbd?: StringFilter<"Reports"> | string
    batch?: StringFilter<"Reports"> | string
    name?: StringFilter<"Reports"> | string
    description?: StringFilter<"Reports"> | string
    status?: EnumReportStatusFilter<"Reports"> | $Enums.ReportStatus
    createdAt?: DateTimeFilter<"Reports"> | Date | string
    updatedAt?: DateTimeFilter<"Reports"> | Date | string
    codes?: CodesListRelationFilter
  }

  export type ReportsOrderByWithRelationInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    gtin?: SortOrder
    manufactureDate?: SortOrder
    bbd?: SortOrder
    batch?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    codes?: CodesOrderByRelationAggregateInput
  }

  export type ReportsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ReportsWhereInput | ReportsWhereInput[]
    OR?: ReportsWhereInput[]
    NOT?: ReportsWhereInput | ReportsWhereInput[]
    startDate?: DateTimeFilter<"Reports"> | Date | string
    endDate?: DateTimeFilter<"Reports"> | Date | string
    gtin?: StringFilter<"Reports"> | string
    manufactureDate?: StringFilter<"Reports"> | string
    bbd?: StringFilter<"Reports"> | string
    batch?: StringFilter<"Reports"> | string
    name?: StringFilter<"Reports"> | string
    description?: StringFilter<"Reports"> | string
    status?: EnumReportStatusFilter<"Reports"> | $Enums.ReportStatus
    createdAt?: DateTimeFilter<"Reports"> | Date | string
    updatedAt?: DateTimeFilter<"Reports"> | Date | string
    codes?: CodesListRelationFilter
  }, "id">

  export type ReportsOrderByWithAggregationInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    gtin?: SortOrder
    manufactureDate?: SortOrder
    bbd?: SortOrder
    batch?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ReportsCountOrderByAggregateInput
    _max?: ReportsMaxOrderByAggregateInput
    _min?: ReportsMinOrderByAggregateInput
  }

  export type ReportsScalarWhereWithAggregatesInput = {
    AND?: ReportsScalarWhereWithAggregatesInput | ReportsScalarWhereWithAggregatesInput[]
    OR?: ReportsScalarWhereWithAggregatesInput[]
    NOT?: ReportsScalarWhereWithAggregatesInput | ReportsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Reports"> | string
    startDate?: DateTimeWithAggregatesFilter<"Reports"> | Date | string
    endDate?: DateTimeWithAggregatesFilter<"Reports"> | Date | string
    gtin?: StringWithAggregatesFilter<"Reports"> | string
    manufactureDate?: StringWithAggregatesFilter<"Reports"> | string
    bbd?: StringWithAggregatesFilter<"Reports"> | string
    batch?: StringWithAggregatesFilter<"Reports"> | string
    name?: StringWithAggregatesFilter<"Reports"> | string
    description?: StringWithAggregatesFilter<"Reports"> | string
    status?: EnumReportStatusWithAggregatesFilter<"Reports"> | $Enums.ReportStatus
    createdAt?: DateTimeWithAggregatesFilter<"Reports"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Reports"> | Date | string
  }

  export type CodesWhereInput = {
    AND?: CodesWhereInput | CodesWhereInput[]
    OR?: CodesWhereInput[]
    NOT?: CodesWhereInput | CodesWhereInput[]
    id?: StringFilter<"Codes"> | string
    code?: StringFilter<"Codes"> | string
    gtin?: StringFilter<"Codes"> | string
    boxNumber?: IntNullableFilter<"Codes"> | number | null
    boxLabel?: StringNullableFilter<"Codes"> | string | null
    palletNumber?: IntNullableFilter<"Codes"> | number | null
    palletLabel?: StringNullableFilter<"Codes"> | string | null
    status?: EnumCodeStatusFilter<"Codes"> | $Enums.CodeStatus
    reportId?: StringFilter<"Codes"> | string
    report?: XOR<ReportsScalarRelationFilter, ReportsWhereInput>
    scans?: ShipmentScanListRelationFilter
  }

  export type CodesOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    gtin?: SortOrder
    boxNumber?: SortOrderInput | SortOrder
    boxLabel?: SortOrderInput | SortOrder
    palletNumber?: SortOrderInput | SortOrder
    palletLabel?: SortOrderInput | SortOrder
    status?: SortOrder
    reportId?: SortOrder
    report?: ReportsOrderByWithRelationInput
    scans?: ShipmentScanOrderByRelationAggregateInput
  }

  export type CodesWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: CodesWhereInput | CodesWhereInput[]
    OR?: CodesWhereInput[]
    NOT?: CodesWhereInput | CodesWhereInput[]
    gtin?: StringFilter<"Codes"> | string
    boxNumber?: IntNullableFilter<"Codes"> | number | null
    boxLabel?: StringNullableFilter<"Codes"> | string | null
    palletNumber?: IntNullableFilter<"Codes"> | number | null
    palletLabel?: StringNullableFilter<"Codes"> | string | null
    status?: EnumCodeStatusFilter<"Codes"> | $Enums.CodeStatus
    reportId?: StringFilter<"Codes"> | string
    report?: XOR<ReportsScalarRelationFilter, ReportsWhereInput>
    scans?: ShipmentScanListRelationFilter
  }, "id" | "code">

  export type CodesOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    gtin?: SortOrder
    boxNumber?: SortOrderInput | SortOrder
    boxLabel?: SortOrderInput | SortOrder
    palletNumber?: SortOrderInput | SortOrder
    palletLabel?: SortOrderInput | SortOrder
    status?: SortOrder
    reportId?: SortOrder
    _count?: CodesCountOrderByAggregateInput
    _avg?: CodesAvgOrderByAggregateInput
    _max?: CodesMaxOrderByAggregateInput
    _min?: CodesMinOrderByAggregateInput
    _sum?: CodesSumOrderByAggregateInput
  }

  export type CodesScalarWhereWithAggregatesInput = {
    AND?: CodesScalarWhereWithAggregatesInput | CodesScalarWhereWithAggregatesInput[]
    OR?: CodesScalarWhereWithAggregatesInput[]
    NOT?: CodesScalarWhereWithAggregatesInput | CodesScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Codes"> | string
    code?: StringWithAggregatesFilter<"Codes"> | string
    gtin?: StringWithAggregatesFilter<"Codes"> | string
    boxNumber?: IntNullableWithAggregatesFilter<"Codes"> | number | null
    boxLabel?: StringNullableWithAggregatesFilter<"Codes"> | string | null
    palletNumber?: IntNullableWithAggregatesFilter<"Codes"> | number | null
    palletLabel?: StringNullableWithAggregatesFilter<"Codes"> | string | null
    status?: EnumCodeStatusWithAggregatesFilter<"Codes"> | $Enums.CodeStatus
    reportId?: StringWithAggregatesFilter<"Codes"> | string
  }

  export type ProductTemplateWhereInput = {
    AND?: ProductTemplateWhereInput | ProductTemplateWhereInput[]
    OR?: ProductTemplateWhereInput[]
    NOT?: ProductTemplateWhereInput | ProductTemplateWhereInput[]
    id?: StringFilter<"ProductTemplate"> | string
    gtin?: StringFilter<"ProductTemplate"> | string
    name?: StringFilter<"ProductTemplate"> | string
    description?: StringNullableFilter<"ProductTemplate"> | string | null
    manufactureDate?: StringNullableFilter<"ProductTemplate"> | string | null
    bbd?: StringNullableFilter<"ProductTemplate"> | string | null
    createdAt?: DateTimeFilter<"ProductTemplate"> | Date | string
    updatedAt?: DateTimeFilter<"ProductTemplate"> | Date | string
    certificates?: CertificateListRelationFilter
    products?: ShipmentProductListRelationFilter
  }

  export type ProductTemplateOrderByWithRelationInput = {
    id?: SortOrder
    gtin?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    manufactureDate?: SortOrderInput | SortOrder
    bbd?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    certificates?: CertificateOrderByRelationAggregateInput
    products?: ShipmentProductOrderByRelationAggregateInput
  }

  export type ProductTemplateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    gtin?: string
    AND?: ProductTemplateWhereInput | ProductTemplateWhereInput[]
    OR?: ProductTemplateWhereInput[]
    NOT?: ProductTemplateWhereInput | ProductTemplateWhereInput[]
    name?: StringFilter<"ProductTemplate"> | string
    description?: StringNullableFilter<"ProductTemplate"> | string | null
    manufactureDate?: StringNullableFilter<"ProductTemplate"> | string | null
    bbd?: StringNullableFilter<"ProductTemplate"> | string | null
    createdAt?: DateTimeFilter<"ProductTemplate"> | Date | string
    updatedAt?: DateTimeFilter<"ProductTemplate"> | Date | string
    certificates?: CertificateListRelationFilter
    products?: ShipmentProductListRelationFilter
  }, "id" | "gtin">

  export type ProductTemplateOrderByWithAggregationInput = {
    id?: SortOrder
    gtin?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    manufactureDate?: SortOrderInput | SortOrder
    bbd?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProductTemplateCountOrderByAggregateInput
    _max?: ProductTemplateMaxOrderByAggregateInput
    _min?: ProductTemplateMinOrderByAggregateInput
  }

  export type ProductTemplateScalarWhereWithAggregatesInput = {
    AND?: ProductTemplateScalarWhereWithAggregatesInput | ProductTemplateScalarWhereWithAggregatesInput[]
    OR?: ProductTemplateScalarWhereWithAggregatesInput[]
    NOT?: ProductTemplateScalarWhereWithAggregatesInput | ProductTemplateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ProductTemplate"> | string
    gtin?: StringWithAggregatesFilter<"ProductTemplate"> | string
    name?: StringWithAggregatesFilter<"ProductTemplate"> | string
    description?: StringNullableWithAggregatesFilter<"ProductTemplate"> | string | null
    manufactureDate?: StringNullableWithAggregatesFilter<"ProductTemplate"> | string | null
    bbd?: StringNullableWithAggregatesFilter<"ProductTemplate"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ProductTemplate"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ProductTemplate"> | Date | string
  }

  export type CertificateWhereInput = {
    AND?: CertificateWhereInput | CertificateWhereInput[]
    OR?: CertificateWhereInput[]
    NOT?: CertificateWhereInput | CertificateWhereInput[]
    id?: StringFilter<"Certificate"> | string
    type?: StringFilter<"Certificate"> | string
    number?: StringFilter<"Certificate"> | string
    certificateDate?: DateTimeFilter<"Certificate"> | Date | string
    templateId?: StringFilter<"Certificate"> | string
    template?: XOR<ProductTemplateScalarRelationFilter, ProductTemplateWhereInput>
  }

  export type CertificateOrderByWithRelationInput = {
    id?: SortOrder
    type?: SortOrder
    number?: SortOrder
    certificateDate?: SortOrder
    templateId?: SortOrder
    template?: ProductTemplateOrderByWithRelationInput
  }

  export type CertificateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CertificateWhereInput | CertificateWhereInput[]
    OR?: CertificateWhereInput[]
    NOT?: CertificateWhereInput | CertificateWhereInput[]
    type?: StringFilter<"Certificate"> | string
    number?: StringFilter<"Certificate"> | string
    certificateDate?: DateTimeFilter<"Certificate"> | Date | string
    templateId?: StringFilter<"Certificate"> | string
    template?: XOR<ProductTemplateScalarRelationFilter, ProductTemplateWhereInput>
  }, "id">

  export type CertificateOrderByWithAggregationInput = {
    id?: SortOrder
    type?: SortOrder
    number?: SortOrder
    certificateDate?: SortOrder
    templateId?: SortOrder
    _count?: CertificateCountOrderByAggregateInput
    _max?: CertificateMaxOrderByAggregateInput
    _min?: CertificateMinOrderByAggregateInput
  }

  export type CertificateScalarWhereWithAggregatesInput = {
    AND?: CertificateScalarWhereWithAggregatesInput | CertificateScalarWhereWithAggregatesInput[]
    OR?: CertificateScalarWhereWithAggregatesInput[]
    NOT?: CertificateScalarWhereWithAggregatesInput | CertificateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Certificate"> | string
    type?: StringWithAggregatesFilter<"Certificate"> | string
    number?: StringWithAggregatesFilter<"Certificate"> | string
    certificateDate?: DateTimeWithAggregatesFilter<"Certificate"> | Date | string
    templateId?: StringWithAggregatesFilter<"Certificate"> | string
  }

  export type ShipmentTaskWhereInput = {
    AND?: ShipmentTaskWhereInput | ShipmentTaskWhereInput[]
    OR?: ShipmentTaskWhereInput[]
    NOT?: ShipmentTaskWhereInput | ShipmentTaskWhereInput[]
    id?: StringFilter<"ShipmentTask"> | string
    group?: StringFilter<"ShipmentTask"> | string
    shippingDoc?: StringFilter<"ShipmentTask"> | string
    nomerTn?: StringNullableFilter<"ShipmentTask"> | string | null
    country?: StringFilter<"ShipmentTask"> | string
    agent?: IntFilter<"ShipmentTask"> | number
    contract?: StringNullableFilter<"ShipmentTask"> | string | null
    currency?: EnumCurrencyFilter<"ShipmentTask"> | $Enums.Currency
    operationDate?: DateTimeFilter<"ShipmentTask"> | Date | string
    plannedDate?: DateTimeNullableFilter<"ShipmentTask"> | Date | string | null
    statusCollect?: EnumCollectStatusFilter<"ShipmentTask"> | $Enums.CollectStatus
    statusShip?: EnumShipStatusFilter<"ShipmentTask"> | $Enums.ShipStatus
    createdAt?: DateTimeFilter<"ShipmentTask"> | Date | string
    updatedAt?: DateTimeFilter<"ShipmentTask"> | Date | string
    products?: ShipmentProductListRelationFilter
    scans?: ShipmentScanListRelationFilter
  }

  export type ShipmentTaskOrderByWithRelationInput = {
    id?: SortOrder
    group?: SortOrder
    shippingDoc?: SortOrder
    nomerTn?: SortOrderInput | SortOrder
    country?: SortOrder
    agent?: SortOrder
    contract?: SortOrderInput | SortOrder
    currency?: SortOrder
    operationDate?: SortOrder
    plannedDate?: SortOrderInput | SortOrder
    statusCollect?: SortOrder
    statusShip?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    products?: ShipmentProductOrderByRelationAggregateInput
    scans?: ShipmentScanOrderByRelationAggregateInput
  }

  export type ShipmentTaskWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ShipmentTaskWhereInput | ShipmentTaskWhereInput[]
    OR?: ShipmentTaskWhereInput[]
    NOT?: ShipmentTaskWhereInput | ShipmentTaskWhereInput[]
    group?: StringFilter<"ShipmentTask"> | string
    shippingDoc?: StringFilter<"ShipmentTask"> | string
    nomerTn?: StringNullableFilter<"ShipmentTask"> | string | null
    country?: StringFilter<"ShipmentTask"> | string
    agent?: IntFilter<"ShipmentTask"> | number
    contract?: StringNullableFilter<"ShipmentTask"> | string | null
    currency?: EnumCurrencyFilter<"ShipmentTask"> | $Enums.Currency
    operationDate?: DateTimeFilter<"ShipmentTask"> | Date | string
    plannedDate?: DateTimeNullableFilter<"ShipmentTask"> | Date | string | null
    statusCollect?: EnumCollectStatusFilter<"ShipmentTask"> | $Enums.CollectStatus
    statusShip?: EnumShipStatusFilter<"ShipmentTask"> | $Enums.ShipStatus
    createdAt?: DateTimeFilter<"ShipmentTask"> | Date | string
    updatedAt?: DateTimeFilter<"ShipmentTask"> | Date | string
    products?: ShipmentProductListRelationFilter
    scans?: ShipmentScanListRelationFilter
  }, "id">

  export type ShipmentTaskOrderByWithAggregationInput = {
    id?: SortOrder
    group?: SortOrder
    shippingDoc?: SortOrder
    nomerTn?: SortOrderInput | SortOrder
    country?: SortOrder
    agent?: SortOrder
    contract?: SortOrderInput | SortOrder
    currency?: SortOrder
    operationDate?: SortOrder
    plannedDate?: SortOrderInput | SortOrder
    statusCollect?: SortOrder
    statusShip?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ShipmentTaskCountOrderByAggregateInput
    _avg?: ShipmentTaskAvgOrderByAggregateInput
    _max?: ShipmentTaskMaxOrderByAggregateInput
    _min?: ShipmentTaskMinOrderByAggregateInput
    _sum?: ShipmentTaskSumOrderByAggregateInput
  }

  export type ShipmentTaskScalarWhereWithAggregatesInput = {
    AND?: ShipmentTaskScalarWhereWithAggregatesInput | ShipmentTaskScalarWhereWithAggregatesInput[]
    OR?: ShipmentTaskScalarWhereWithAggregatesInput[]
    NOT?: ShipmentTaskScalarWhereWithAggregatesInput | ShipmentTaskScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ShipmentTask"> | string
    group?: StringWithAggregatesFilter<"ShipmentTask"> | string
    shippingDoc?: StringWithAggregatesFilter<"ShipmentTask"> | string
    nomerTn?: StringNullableWithAggregatesFilter<"ShipmentTask"> | string | null
    country?: StringWithAggregatesFilter<"ShipmentTask"> | string
    agent?: IntWithAggregatesFilter<"ShipmentTask"> | number
    contract?: StringNullableWithAggregatesFilter<"ShipmentTask"> | string | null
    currency?: EnumCurrencyWithAggregatesFilter<"ShipmentTask"> | $Enums.Currency
    operationDate?: DateTimeWithAggregatesFilter<"ShipmentTask"> | Date | string
    plannedDate?: DateTimeNullableWithAggregatesFilter<"ShipmentTask"> | Date | string | null
    statusCollect?: EnumCollectStatusWithAggregatesFilter<"ShipmentTask"> | $Enums.CollectStatus
    statusShip?: EnumShipStatusWithAggregatesFilter<"ShipmentTask"> | $Enums.ShipStatus
    createdAt?: DateTimeWithAggregatesFilter<"ShipmentTask"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ShipmentTask"> | Date | string
  }

  export type ShipmentProductWhereInput = {
    AND?: ShipmentProductWhereInput | ShipmentProductWhereInput[]
    OR?: ShipmentProductWhereInput[]
    NOT?: ShipmentProductWhereInput | ShipmentProductWhereInput[]
    id?: StringFilter<"ShipmentProduct"> | string
    shipmentId?: StringFilter<"ShipmentProduct"> | string
    templateId?: StringFilter<"ShipmentProduct"> | string
    cost?: FloatFilter<"ShipmentProduct"> | number
    tax?: FloatFilter<"ShipmentProduct"> | number
    currency?: StringFilter<"ShipmentProduct"> | string
    plannedQty?: IntFilter<"ShipmentProduct"> | number
    shipment?: XOR<ShipmentTaskScalarRelationFilter, ShipmentTaskWhereInput>
    template?: XOR<ProductTemplateScalarRelationFilter, ProductTemplateWhereInput>
    scans?: ShipmentScanListRelationFilter
  }

  export type ShipmentProductOrderByWithRelationInput = {
    id?: SortOrder
    shipmentId?: SortOrder
    templateId?: SortOrder
    cost?: SortOrder
    tax?: SortOrder
    currency?: SortOrder
    plannedQty?: SortOrder
    shipment?: ShipmentTaskOrderByWithRelationInput
    template?: ProductTemplateOrderByWithRelationInput
    scans?: ShipmentScanOrderByRelationAggregateInput
  }

  export type ShipmentProductWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ShipmentProductWhereInput | ShipmentProductWhereInput[]
    OR?: ShipmentProductWhereInput[]
    NOT?: ShipmentProductWhereInput | ShipmentProductWhereInput[]
    shipmentId?: StringFilter<"ShipmentProduct"> | string
    templateId?: StringFilter<"ShipmentProduct"> | string
    cost?: FloatFilter<"ShipmentProduct"> | number
    tax?: FloatFilter<"ShipmentProduct"> | number
    currency?: StringFilter<"ShipmentProduct"> | string
    plannedQty?: IntFilter<"ShipmentProduct"> | number
    shipment?: XOR<ShipmentTaskScalarRelationFilter, ShipmentTaskWhereInput>
    template?: XOR<ProductTemplateScalarRelationFilter, ProductTemplateWhereInput>
    scans?: ShipmentScanListRelationFilter
  }, "id">

  export type ShipmentProductOrderByWithAggregationInput = {
    id?: SortOrder
    shipmentId?: SortOrder
    templateId?: SortOrder
    cost?: SortOrder
    tax?: SortOrder
    currency?: SortOrder
    plannedQty?: SortOrder
    _count?: ShipmentProductCountOrderByAggregateInput
    _avg?: ShipmentProductAvgOrderByAggregateInput
    _max?: ShipmentProductMaxOrderByAggregateInput
    _min?: ShipmentProductMinOrderByAggregateInput
    _sum?: ShipmentProductSumOrderByAggregateInput
  }

  export type ShipmentProductScalarWhereWithAggregatesInput = {
    AND?: ShipmentProductScalarWhereWithAggregatesInput | ShipmentProductScalarWhereWithAggregatesInput[]
    OR?: ShipmentProductScalarWhereWithAggregatesInput[]
    NOT?: ShipmentProductScalarWhereWithAggregatesInput | ShipmentProductScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ShipmentProduct"> | string
    shipmentId?: StringWithAggregatesFilter<"ShipmentProduct"> | string
    templateId?: StringWithAggregatesFilter<"ShipmentProduct"> | string
    cost?: FloatWithAggregatesFilter<"ShipmentProduct"> | number
    tax?: FloatWithAggregatesFilter<"ShipmentProduct"> | number
    currency?: StringWithAggregatesFilter<"ShipmentProduct"> | string
    plannedQty?: IntWithAggregatesFilter<"ShipmentProduct"> | number
  }

  export type ShipmentScanWhereInput = {
    AND?: ShipmentScanWhereInput | ShipmentScanWhereInput[]
    OR?: ShipmentScanWhereInput[]
    NOT?: ShipmentScanWhereInput | ShipmentScanWhereInput[]
    id?: StringFilter<"ShipmentScan"> | string
    shipmentTaskId?: StringFilter<"ShipmentScan"> | string
    shipmentProductId?: StringFilter<"ShipmentScan"> | string
    codeId?: StringFilter<"ShipmentScan"> | string
    createdAt?: DateTimeFilter<"ShipmentScan"> | Date | string
    deletedAt?: DateTimeNullableFilter<"ShipmentScan"> | Date | string | null
    shipmentTask?: XOR<ShipmentTaskScalarRelationFilter, ShipmentTaskWhereInput>
    shipmentProduct?: XOR<ShipmentProductScalarRelationFilter, ShipmentProductWhereInput>
    code?: XOR<CodesScalarRelationFilter, CodesWhereInput>
  }

  export type ShipmentScanOrderByWithRelationInput = {
    id?: SortOrder
    shipmentTaskId?: SortOrder
    shipmentProductId?: SortOrder
    codeId?: SortOrder
    createdAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    shipmentTask?: ShipmentTaskOrderByWithRelationInput
    shipmentProduct?: ShipmentProductOrderByWithRelationInput
    code?: CodesOrderByWithRelationInput
  }

  export type ShipmentScanWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    codeId_shipmentTaskId?: ShipmentScanCodeIdShipmentTaskIdCompoundUniqueInput
    AND?: ShipmentScanWhereInput | ShipmentScanWhereInput[]
    OR?: ShipmentScanWhereInput[]
    NOT?: ShipmentScanWhereInput | ShipmentScanWhereInput[]
    shipmentTaskId?: StringFilter<"ShipmentScan"> | string
    shipmentProductId?: StringFilter<"ShipmentScan"> | string
    codeId?: StringFilter<"ShipmentScan"> | string
    createdAt?: DateTimeFilter<"ShipmentScan"> | Date | string
    deletedAt?: DateTimeNullableFilter<"ShipmentScan"> | Date | string | null
    shipmentTask?: XOR<ShipmentTaskScalarRelationFilter, ShipmentTaskWhereInput>
    shipmentProduct?: XOR<ShipmentProductScalarRelationFilter, ShipmentProductWhereInput>
    code?: XOR<CodesScalarRelationFilter, CodesWhereInput>
  }, "id" | "codeId_shipmentTaskId">

  export type ShipmentScanOrderByWithAggregationInput = {
    id?: SortOrder
    shipmentTaskId?: SortOrder
    shipmentProductId?: SortOrder
    codeId?: SortOrder
    createdAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    _count?: ShipmentScanCountOrderByAggregateInput
    _max?: ShipmentScanMaxOrderByAggregateInput
    _min?: ShipmentScanMinOrderByAggregateInput
  }

  export type ShipmentScanScalarWhereWithAggregatesInput = {
    AND?: ShipmentScanScalarWhereWithAggregatesInput | ShipmentScanScalarWhereWithAggregatesInput[]
    OR?: ShipmentScanScalarWhereWithAggregatesInput[]
    NOT?: ShipmentScanScalarWhereWithAggregatesInput | ShipmentScanScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ShipmentScan"> | string
    shipmentTaskId?: StringWithAggregatesFilter<"ShipmentScan"> | string
    shipmentProductId?: StringWithAggregatesFilter<"ShipmentScan"> | string
    codeId?: StringWithAggregatesFilter<"ShipmentScan"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ShipmentScan"> | Date | string
    deletedAt?: DateTimeNullableWithAggregatesFilter<"ShipmentScan"> | Date | string | null
  }

  export type ReportsCreateInput = {
    id?: string
    startDate: Date | string
    endDate: Date | string
    gtin: string
    manufactureDate: string
    bbd: string
    batch: string
    name: string
    description: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    codes?: CodesCreateNestedManyWithoutReportInput
  }

  export type ReportsUncheckedCreateInput = {
    id?: string
    startDate: Date | string
    endDate: Date | string
    gtin: string
    manufactureDate: string
    bbd: string
    batch: string
    name: string
    description: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    codes?: CodesUncheckedCreateNestedManyWithoutReportInput
  }

  export type ReportsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    gtin?: StringFieldUpdateOperationsInput | string
    manufactureDate?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    codes?: CodesUpdateManyWithoutReportNestedInput
  }

  export type ReportsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    gtin?: StringFieldUpdateOperationsInput | string
    manufactureDate?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    codes?: CodesUncheckedUpdateManyWithoutReportNestedInput
  }

  export type ReportsCreateManyInput = {
    id?: string
    startDate: Date | string
    endDate: Date | string
    gtin: string
    manufactureDate: string
    bbd: string
    batch: string
    name: string
    description: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ReportsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    gtin?: StringFieldUpdateOperationsInput | string
    manufactureDate?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    gtin?: StringFieldUpdateOperationsInput | string
    manufactureDate?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CodesCreateInput = {
    id?: string
    code: string
    gtin: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    report: ReportsCreateNestedOneWithoutCodesInput
    scans?: ShipmentScanCreateNestedManyWithoutCodeInput
  }

  export type CodesUncheckedCreateInput = {
    id?: string
    code: string
    gtin: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    reportId: string
    scans?: ShipmentScanUncheckedCreateNestedManyWithoutCodeInput
  }

  export type CodesUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    report?: ReportsUpdateOneRequiredWithoutCodesNestedInput
    scans?: ShipmentScanUpdateManyWithoutCodeNestedInput
  }

  export type CodesUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    reportId?: StringFieldUpdateOperationsInput | string
    scans?: ShipmentScanUncheckedUpdateManyWithoutCodeNestedInput
  }

  export type CodesCreateManyInput = {
    id?: string
    code: string
    gtin: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    reportId: string
  }

  export type CodesUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
  }

  export type CodesUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    reportId?: StringFieldUpdateOperationsInput | string
  }

  export type ProductTemplateCreateInput = {
    id?: string
    gtin: string
    name: string
    description?: string | null
    manufactureDate?: string | null
    bbd?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    certificates?: CertificateCreateNestedManyWithoutTemplateInput
    products?: ShipmentProductCreateNestedManyWithoutTemplateInput
  }

  export type ProductTemplateUncheckedCreateInput = {
    id?: string
    gtin: string
    name: string
    description?: string | null
    manufactureDate?: string | null
    bbd?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    certificates?: CertificateUncheckedCreateNestedManyWithoutTemplateInput
    products?: ShipmentProductUncheckedCreateNestedManyWithoutTemplateInput
  }

  export type ProductTemplateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    manufactureDate?: NullableStringFieldUpdateOperationsInput | string | null
    bbd?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    certificates?: CertificateUpdateManyWithoutTemplateNestedInput
    products?: ShipmentProductUpdateManyWithoutTemplateNestedInput
  }

  export type ProductTemplateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    manufactureDate?: NullableStringFieldUpdateOperationsInput | string | null
    bbd?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    certificates?: CertificateUncheckedUpdateManyWithoutTemplateNestedInput
    products?: ShipmentProductUncheckedUpdateManyWithoutTemplateNestedInput
  }

  export type ProductTemplateCreateManyInput = {
    id?: string
    gtin: string
    name: string
    description?: string | null
    manufactureDate?: string | null
    bbd?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProductTemplateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    manufactureDate?: NullableStringFieldUpdateOperationsInput | string | null
    bbd?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProductTemplateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    manufactureDate?: NullableStringFieldUpdateOperationsInput | string | null
    bbd?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CertificateCreateInput = {
    id?: string
    type: string
    number: string
    certificateDate: Date | string
    template: ProductTemplateCreateNestedOneWithoutCertificatesInput
  }

  export type CertificateUncheckedCreateInput = {
    id?: string
    type: string
    number: string
    certificateDate: Date | string
    templateId: string
  }

  export type CertificateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    number?: StringFieldUpdateOperationsInput | string
    certificateDate?: DateTimeFieldUpdateOperationsInput | Date | string
    template?: ProductTemplateUpdateOneRequiredWithoutCertificatesNestedInput
  }

  export type CertificateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    number?: StringFieldUpdateOperationsInput | string
    certificateDate?: DateTimeFieldUpdateOperationsInput | Date | string
    templateId?: StringFieldUpdateOperationsInput | string
  }

  export type CertificateCreateManyInput = {
    id?: string
    type: string
    number: string
    certificateDate: Date | string
    templateId: string
  }

  export type CertificateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    number?: StringFieldUpdateOperationsInput | string
    certificateDate?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CertificateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    number?: StringFieldUpdateOperationsInput | string
    certificateDate?: DateTimeFieldUpdateOperationsInput | Date | string
    templateId?: StringFieldUpdateOperationsInput | string
  }

  export type ShipmentTaskCreateInput = {
    id?: string
    group: string
    shippingDoc: string
    nomerTn?: string | null
    country: string
    agent: number
    contract?: string | null
    currency: $Enums.Currency
    operationDate: Date | string
    plannedDate?: Date | string | null
    statusCollect?: $Enums.CollectStatus
    statusShip?: $Enums.ShipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ShipmentProductCreateNestedManyWithoutShipmentInput
    scans?: ShipmentScanCreateNestedManyWithoutShipmentTaskInput
  }

  export type ShipmentTaskUncheckedCreateInput = {
    id?: string
    group: string
    shippingDoc: string
    nomerTn?: string | null
    country: string
    agent: number
    contract?: string | null
    currency: $Enums.Currency
    operationDate: Date | string
    plannedDate?: Date | string | null
    statusCollect?: $Enums.CollectStatus
    statusShip?: $Enums.ShipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ShipmentProductUncheckedCreateNestedManyWithoutShipmentInput
    scans?: ShipmentScanUncheckedCreateNestedManyWithoutShipmentTaskInput
  }

  export type ShipmentTaskUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    group?: StringFieldUpdateOperationsInput | string
    shippingDoc?: StringFieldUpdateOperationsInput | string
    nomerTn?: NullableStringFieldUpdateOperationsInput | string | null
    country?: StringFieldUpdateOperationsInput | string
    agent?: IntFieldUpdateOperationsInput | number
    contract?: NullableStringFieldUpdateOperationsInput | string | null
    currency?: EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency
    operationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    plannedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusCollect?: EnumCollectStatusFieldUpdateOperationsInput | $Enums.CollectStatus
    statusShip?: EnumShipStatusFieldUpdateOperationsInput | $Enums.ShipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ShipmentProductUpdateManyWithoutShipmentNestedInput
    scans?: ShipmentScanUpdateManyWithoutShipmentTaskNestedInput
  }

  export type ShipmentTaskUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    group?: StringFieldUpdateOperationsInput | string
    shippingDoc?: StringFieldUpdateOperationsInput | string
    nomerTn?: NullableStringFieldUpdateOperationsInput | string | null
    country?: StringFieldUpdateOperationsInput | string
    agent?: IntFieldUpdateOperationsInput | number
    contract?: NullableStringFieldUpdateOperationsInput | string | null
    currency?: EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency
    operationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    plannedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusCollect?: EnumCollectStatusFieldUpdateOperationsInput | $Enums.CollectStatus
    statusShip?: EnumShipStatusFieldUpdateOperationsInput | $Enums.ShipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ShipmentProductUncheckedUpdateManyWithoutShipmentNestedInput
    scans?: ShipmentScanUncheckedUpdateManyWithoutShipmentTaskNestedInput
  }

  export type ShipmentTaskCreateManyInput = {
    id?: string
    group: string
    shippingDoc: string
    nomerTn?: string | null
    country: string
    agent: number
    contract?: string | null
    currency: $Enums.Currency
    operationDate: Date | string
    plannedDate?: Date | string | null
    statusCollect?: $Enums.CollectStatus
    statusShip?: $Enums.ShipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ShipmentTaskUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    group?: StringFieldUpdateOperationsInput | string
    shippingDoc?: StringFieldUpdateOperationsInput | string
    nomerTn?: NullableStringFieldUpdateOperationsInput | string | null
    country?: StringFieldUpdateOperationsInput | string
    agent?: IntFieldUpdateOperationsInput | number
    contract?: NullableStringFieldUpdateOperationsInput | string | null
    currency?: EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency
    operationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    plannedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusCollect?: EnumCollectStatusFieldUpdateOperationsInput | $Enums.CollectStatus
    statusShip?: EnumShipStatusFieldUpdateOperationsInput | $Enums.ShipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShipmentTaskUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    group?: StringFieldUpdateOperationsInput | string
    shippingDoc?: StringFieldUpdateOperationsInput | string
    nomerTn?: NullableStringFieldUpdateOperationsInput | string | null
    country?: StringFieldUpdateOperationsInput | string
    agent?: IntFieldUpdateOperationsInput | number
    contract?: NullableStringFieldUpdateOperationsInput | string | null
    currency?: EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency
    operationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    plannedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusCollect?: EnumCollectStatusFieldUpdateOperationsInput | $Enums.CollectStatus
    statusShip?: EnumShipStatusFieldUpdateOperationsInput | $Enums.ShipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShipmentProductCreateInput = {
    id?: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
    shipment: ShipmentTaskCreateNestedOneWithoutProductsInput
    template: ProductTemplateCreateNestedOneWithoutProductsInput
    scans?: ShipmentScanCreateNestedManyWithoutShipmentProductInput
  }

  export type ShipmentProductUncheckedCreateInput = {
    id?: string
    shipmentId: string
    templateId: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
    scans?: ShipmentScanUncheckedCreateNestedManyWithoutShipmentProductInput
  }

  export type ShipmentProductUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
    shipment?: ShipmentTaskUpdateOneRequiredWithoutProductsNestedInput
    template?: ProductTemplateUpdateOneRequiredWithoutProductsNestedInput
    scans?: ShipmentScanUpdateManyWithoutShipmentProductNestedInput
  }

  export type ShipmentProductUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentId?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
    scans?: ShipmentScanUncheckedUpdateManyWithoutShipmentProductNestedInput
  }

  export type ShipmentProductCreateManyInput = {
    id?: string
    shipmentId: string
    templateId: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
  }

  export type ShipmentProductUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
  }

  export type ShipmentProductUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentId?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
  }

  export type ShipmentScanCreateInput = {
    id?: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
    shipmentTask: ShipmentTaskCreateNestedOneWithoutScansInput
    shipmentProduct: ShipmentProductCreateNestedOneWithoutScansInput
    code: CodesCreateNestedOneWithoutScansInput
  }

  export type ShipmentScanUncheckedCreateInput = {
    id?: string
    shipmentTaskId: string
    shipmentProductId: string
    codeId: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
  }

  export type ShipmentScanUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    shipmentTask?: ShipmentTaskUpdateOneRequiredWithoutScansNestedInput
    shipmentProduct?: ShipmentProductUpdateOneRequiredWithoutScansNestedInput
    code?: CodesUpdateOneRequiredWithoutScansNestedInput
  }

  export type ShipmentScanUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentTaskId?: StringFieldUpdateOperationsInput | string
    shipmentProductId?: StringFieldUpdateOperationsInput | string
    codeId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ShipmentScanCreateManyInput = {
    id?: string
    shipmentTaskId: string
    shipmentProductId: string
    codeId: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
  }

  export type ShipmentScanUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ShipmentScanUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentTaskId?: StringFieldUpdateOperationsInput | string
    shipmentProductId?: StringFieldUpdateOperationsInput | string
    codeId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type EnumReportStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusFilter<$PrismaModel> | $Enums.ReportStatus
  }

  export type CodesListRelationFilter = {
    every?: CodesWhereInput
    some?: CodesWhereInput
    none?: CodesWhereInput
  }

  export type CodesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ReportsCountOrderByAggregateInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    gtin?: SortOrder
    manufactureDate?: SortOrder
    bbd?: SortOrder
    batch?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReportsMaxOrderByAggregateInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    gtin?: SortOrder
    manufactureDate?: SortOrder
    bbd?: SortOrder
    batch?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReportsMinOrderByAggregateInput = {
    id?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    gtin?: SortOrder
    manufactureDate?: SortOrder
    bbd?: SortOrder
    batch?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumReportStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReportStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportStatusFilter<$PrismaModel>
    _max?: NestedEnumReportStatusFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumCodeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CodeStatus | EnumCodeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCodeStatusFilter<$PrismaModel> | $Enums.CodeStatus
  }

  export type ReportsScalarRelationFilter = {
    is?: ReportsWhereInput
    isNot?: ReportsWhereInput
  }

  export type ShipmentScanListRelationFilter = {
    every?: ShipmentScanWhereInput
    some?: ShipmentScanWhereInput
    none?: ShipmentScanWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ShipmentScanOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CodesCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    gtin?: SortOrder
    boxNumber?: SortOrder
    boxLabel?: SortOrder
    palletNumber?: SortOrder
    palletLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
  }

  export type CodesAvgOrderByAggregateInput = {
    boxNumber?: SortOrder
    palletNumber?: SortOrder
  }

  export type CodesMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    gtin?: SortOrder
    boxNumber?: SortOrder
    boxLabel?: SortOrder
    palletNumber?: SortOrder
    palletLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
  }

  export type CodesMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    gtin?: SortOrder
    boxNumber?: SortOrder
    boxLabel?: SortOrder
    palletNumber?: SortOrder
    palletLabel?: SortOrder
    status?: SortOrder
    reportId?: SortOrder
  }

  export type CodesSumOrderByAggregateInput = {
    boxNumber?: SortOrder
    palletNumber?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumCodeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CodeStatus | EnumCodeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCodeStatusWithAggregatesFilter<$PrismaModel> | $Enums.CodeStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCodeStatusFilter<$PrismaModel>
    _max?: NestedEnumCodeStatusFilter<$PrismaModel>
  }

  export type CertificateListRelationFilter = {
    every?: CertificateWhereInput
    some?: CertificateWhereInput
    none?: CertificateWhereInput
  }

  export type ShipmentProductListRelationFilter = {
    every?: ShipmentProductWhereInput
    some?: ShipmentProductWhereInput
    none?: ShipmentProductWhereInput
  }

  export type CertificateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ShipmentProductOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ProductTemplateCountOrderByAggregateInput = {
    id?: SortOrder
    gtin?: SortOrder
    name?: SortOrder
    description?: SortOrder
    manufactureDate?: SortOrder
    bbd?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductTemplateMaxOrderByAggregateInput = {
    id?: SortOrder
    gtin?: SortOrder
    name?: SortOrder
    description?: SortOrder
    manufactureDate?: SortOrder
    bbd?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductTemplateMinOrderByAggregateInput = {
    id?: SortOrder
    gtin?: SortOrder
    name?: SortOrder
    description?: SortOrder
    manufactureDate?: SortOrder
    bbd?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProductTemplateScalarRelationFilter = {
    is?: ProductTemplateWhereInput
    isNot?: ProductTemplateWhereInput
  }

  export type CertificateCountOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    number?: SortOrder
    certificateDate?: SortOrder
    templateId?: SortOrder
  }

  export type CertificateMaxOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    number?: SortOrder
    certificateDate?: SortOrder
    templateId?: SortOrder
  }

  export type CertificateMinOrderByAggregateInput = {
    id?: SortOrder
    type?: SortOrder
    number?: SortOrder
    certificateDate?: SortOrder
    templateId?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EnumCurrencyFilter<$PrismaModel = never> = {
    equals?: $Enums.Currency | EnumCurrencyFieldRefInput<$PrismaModel>
    in?: $Enums.Currency[] | ListEnumCurrencyFieldRefInput<$PrismaModel>
    notIn?: $Enums.Currency[] | ListEnumCurrencyFieldRefInput<$PrismaModel>
    not?: NestedEnumCurrencyFilter<$PrismaModel> | $Enums.Currency
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type EnumCollectStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CollectStatus | EnumCollectStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CollectStatus[] | ListEnumCollectStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CollectStatus[] | ListEnumCollectStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCollectStatusFilter<$PrismaModel> | $Enums.CollectStatus
  }

  export type EnumShipStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ShipStatus | EnumShipStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ShipStatus[] | ListEnumShipStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ShipStatus[] | ListEnumShipStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumShipStatusFilter<$PrismaModel> | $Enums.ShipStatus
  }

  export type ShipmentTaskCountOrderByAggregateInput = {
    id?: SortOrder
    group?: SortOrder
    shippingDoc?: SortOrder
    nomerTn?: SortOrder
    country?: SortOrder
    agent?: SortOrder
    contract?: SortOrder
    currency?: SortOrder
    operationDate?: SortOrder
    plannedDate?: SortOrder
    statusCollect?: SortOrder
    statusShip?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ShipmentTaskAvgOrderByAggregateInput = {
    agent?: SortOrder
  }

  export type ShipmentTaskMaxOrderByAggregateInput = {
    id?: SortOrder
    group?: SortOrder
    shippingDoc?: SortOrder
    nomerTn?: SortOrder
    country?: SortOrder
    agent?: SortOrder
    contract?: SortOrder
    currency?: SortOrder
    operationDate?: SortOrder
    plannedDate?: SortOrder
    statusCollect?: SortOrder
    statusShip?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ShipmentTaskMinOrderByAggregateInput = {
    id?: SortOrder
    group?: SortOrder
    shippingDoc?: SortOrder
    nomerTn?: SortOrder
    country?: SortOrder
    agent?: SortOrder
    contract?: SortOrder
    currency?: SortOrder
    operationDate?: SortOrder
    plannedDate?: SortOrder
    statusCollect?: SortOrder
    statusShip?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ShipmentTaskSumOrderByAggregateInput = {
    agent?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumCurrencyWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Currency | EnumCurrencyFieldRefInput<$PrismaModel>
    in?: $Enums.Currency[] | ListEnumCurrencyFieldRefInput<$PrismaModel>
    notIn?: $Enums.Currency[] | ListEnumCurrencyFieldRefInput<$PrismaModel>
    not?: NestedEnumCurrencyWithAggregatesFilter<$PrismaModel> | $Enums.Currency
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCurrencyFilter<$PrismaModel>
    _max?: NestedEnumCurrencyFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumCollectStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CollectStatus | EnumCollectStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CollectStatus[] | ListEnumCollectStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CollectStatus[] | ListEnumCollectStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCollectStatusWithAggregatesFilter<$PrismaModel> | $Enums.CollectStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCollectStatusFilter<$PrismaModel>
    _max?: NestedEnumCollectStatusFilter<$PrismaModel>
  }

  export type EnumShipStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ShipStatus | EnumShipStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ShipStatus[] | ListEnumShipStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ShipStatus[] | ListEnumShipStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumShipStatusWithAggregatesFilter<$PrismaModel> | $Enums.ShipStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumShipStatusFilter<$PrismaModel>
    _max?: NestedEnumShipStatusFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type ShipmentTaskScalarRelationFilter = {
    is?: ShipmentTaskWhereInput
    isNot?: ShipmentTaskWhereInput
  }

  export type ShipmentProductCountOrderByAggregateInput = {
    id?: SortOrder
    shipmentId?: SortOrder
    templateId?: SortOrder
    cost?: SortOrder
    tax?: SortOrder
    currency?: SortOrder
    plannedQty?: SortOrder
  }

  export type ShipmentProductAvgOrderByAggregateInput = {
    cost?: SortOrder
    tax?: SortOrder
    plannedQty?: SortOrder
  }

  export type ShipmentProductMaxOrderByAggregateInput = {
    id?: SortOrder
    shipmentId?: SortOrder
    templateId?: SortOrder
    cost?: SortOrder
    tax?: SortOrder
    currency?: SortOrder
    plannedQty?: SortOrder
  }

  export type ShipmentProductMinOrderByAggregateInput = {
    id?: SortOrder
    shipmentId?: SortOrder
    templateId?: SortOrder
    cost?: SortOrder
    tax?: SortOrder
    currency?: SortOrder
    plannedQty?: SortOrder
  }

  export type ShipmentProductSumOrderByAggregateInput = {
    cost?: SortOrder
    tax?: SortOrder
    plannedQty?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type ShipmentProductScalarRelationFilter = {
    is?: ShipmentProductWhereInput
    isNot?: ShipmentProductWhereInput
  }

  export type CodesScalarRelationFilter = {
    is?: CodesWhereInput
    isNot?: CodesWhereInput
  }

  export type ShipmentScanCodeIdShipmentTaskIdCompoundUniqueInput = {
    codeId: string
    shipmentTaskId: string
  }

  export type ShipmentScanCountOrderByAggregateInput = {
    id?: SortOrder
    shipmentTaskId?: SortOrder
    shipmentProductId?: SortOrder
    codeId?: SortOrder
    createdAt?: SortOrder
    deletedAt?: SortOrder
  }

  export type ShipmentScanMaxOrderByAggregateInput = {
    id?: SortOrder
    shipmentTaskId?: SortOrder
    shipmentProductId?: SortOrder
    codeId?: SortOrder
    createdAt?: SortOrder
    deletedAt?: SortOrder
  }

  export type ShipmentScanMinOrderByAggregateInput = {
    id?: SortOrder
    shipmentTaskId?: SortOrder
    shipmentProductId?: SortOrder
    codeId?: SortOrder
    createdAt?: SortOrder
    deletedAt?: SortOrder
  }

  export type CodesCreateNestedManyWithoutReportInput = {
    create?: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput> | CodesCreateWithoutReportInput[] | CodesUncheckedCreateWithoutReportInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutReportInput | CodesCreateOrConnectWithoutReportInput[]
    createMany?: CodesCreateManyReportInputEnvelope
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
  }

  export type CodesUncheckedCreateNestedManyWithoutReportInput = {
    create?: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput> | CodesCreateWithoutReportInput[] | CodesUncheckedCreateWithoutReportInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutReportInput | CodesCreateOrConnectWithoutReportInput[]
    createMany?: CodesCreateManyReportInputEnvelope
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type EnumReportStatusFieldUpdateOperationsInput = {
    set?: $Enums.ReportStatus
  }

  export type CodesUpdateManyWithoutReportNestedInput = {
    create?: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput> | CodesCreateWithoutReportInput[] | CodesUncheckedCreateWithoutReportInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutReportInput | CodesCreateOrConnectWithoutReportInput[]
    upsert?: CodesUpsertWithWhereUniqueWithoutReportInput | CodesUpsertWithWhereUniqueWithoutReportInput[]
    createMany?: CodesCreateManyReportInputEnvelope
    set?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    disconnect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    delete?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    update?: CodesUpdateWithWhereUniqueWithoutReportInput | CodesUpdateWithWhereUniqueWithoutReportInput[]
    updateMany?: CodesUpdateManyWithWhereWithoutReportInput | CodesUpdateManyWithWhereWithoutReportInput[]
    deleteMany?: CodesScalarWhereInput | CodesScalarWhereInput[]
  }

  export type CodesUncheckedUpdateManyWithoutReportNestedInput = {
    create?: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput> | CodesCreateWithoutReportInput[] | CodesUncheckedCreateWithoutReportInput[]
    connectOrCreate?: CodesCreateOrConnectWithoutReportInput | CodesCreateOrConnectWithoutReportInput[]
    upsert?: CodesUpsertWithWhereUniqueWithoutReportInput | CodesUpsertWithWhereUniqueWithoutReportInput[]
    createMany?: CodesCreateManyReportInputEnvelope
    set?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    disconnect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    delete?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    connect?: CodesWhereUniqueInput | CodesWhereUniqueInput[]
    update?: CodesUpdateWithWhereUniqueWithoutReportInput | CodesUpdateWithWhereUniqueWithoutReportInput[]
    updateMany?: CodesUpdateManyWithWhereWithoutReportInput | CodesUpdateManyWithWhereWithoutReportInput[]
    deleteMany?: CodesScalarWhereInput | CodesScalarWhereInput[]
  }

  export type ReportsCreateNestedOneWithoutCodesInput = {
    create?: XOR<ReportsCreateWithoutCodesInput, ReportsUncheckedCreateWithoutCodesInput>
    connectOrCreate?: ReportsCreateOrConnectWithoutCodesInput
    connect?: ReportsWhereUniqueInput
  }

  export type ShipmentScanCreateNestedManyWithoutCodeInput = {
    create?: XOR<ShipmentScanCreateWithoutCodeInput, ShipmentScanUncheckedCreateWithoutCodeInput> | ShipmentScanCreateWithoutCodeInput[] | ShipmentScanUncheckedCreateWithoutCodeInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutCodeInput | ShipmentScanCreateOrConnectWithoutCodeInput[]
    createMany?: ShipmentScanCreateManyCodeInputEnvelope
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
  }

  export type ShipmentScanUncheckedCreateNestedManyWithoutCodeInput = {
    create?: XOR<ShipmentScanCreateWithoutCodeInput, ShipmentScanUncheckedCreateWithoutCodeInput> | ShipmentScanCreateWithoutCodeInput[] | ShipmentScanUncheckedCreateWithoutCodeInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutCodeInput | ShipmentScanCreateOrConnectWithoutCodeInput[]
    createMany?: ShipmentScanCreateManyCodeInputEnvelope
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumCodeStatusFieldUpdateOperationsInput = {
    set?: $Enums.CodeStatus
  }

  export type ReportsUpdateOneRequiredWithoutCodesNestedInput = {
    create?: XOR<ReportsCreateWithoutCodesInput, ReportsUncheckedCreateWithoutCodesInput>
    connectOrCreate?: ReportsCreateOrConnectWithoutCodesInput
    upsert?: ReportsUpsertWithoutCodesInput
    connect?: ReportsWhereUniqueInput
    update?: XOR<XOR<ReportsUpdateToOneWithWhereWithoutCodesInput, ReportsUpdateWithoutCodesInput>, ReportsUncheckedUpdateWithoutCodesInput>
  }

  export type ShipmentScanUpdateManyWithoutCodeNestedInput = {
    create?: XOR<ShipmentScanCreateWithoutCodeInput, ShipmentScanUncheckedCreateWithoutCodeInput> | ShipmentScanCreateWithoutCodeInput[] | ShipmentScanUncheckedCreateWithoutCodeInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutCodeInput | ShipmentScanCreateOrConnectWithoutCodeInput[]
    upsert?: ShipmentScanUpsertWithWhereUniqueWithoutCodeInput | ShipmentScanUpsertWithWhereUniqueWithoutCodeInput[]
    createMany?: ShipmentScanCreateManyCodeInputEnvelope
    set?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    disconnect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    delete?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    update?: ShipmentScanUpdateWithWhereUniqueWithoutCodeInput | ShipmentScanUpdateWithWhereUniqueWithoutCodeInput[]
    updateMany?: ShipmentScanUpdateManyWithWhereWithoutCodeInput | ShipmentScanUpdateManyWithWhereWithoutCodeInput[]
    deleteMany?: ShipmentScanScalarWhereInput | ShipmentScanScalarWhereInput[]
  }

  export type ShipmentScanUncheckedUpdateManyWithoutCodeNestedInput = {
    create?: XOR<ShipmentScanCreateWithoutCodeInput, ShipmentScanUncheckedCreateWithoutCodeInput> | ShipmentScanCreateWithoutCodeInput[] | ShipmentScanUncheckedCreateWithoutCodeInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutCodeInput | ShipmentScanCreateOrConnectWithoutCodeInput[]
    upsert?: ShipmentScanUpsertWithWhereUniqueWithoutCodeInput | ShipmentScanUpsertWithWhereUniqueWithoutCodeInput[]
    createMany?: ShipmentScanCreateManyCodeInputEnvelope
    set?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    disconnect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    delete?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    update?: ShipmentScanUpdateWithWhereUniqueWithoutCodeInput | ShipmentScanUpdateWithWhereUniqueWithoutCodeInput[]
    updateMany?: ShipmentScanUpdateManyWithWhereWithoutCodeInput | ShipmentScanUpdateManyWithWhereWithoutCodeInput[]
    deleteMany?: ShipmentScanScalarWhereInput | ShipmentScanScalarWhereInput[]
  }

  export type CertificateCreateNestedManyWithoutTemplateInput = {
    create?: XOR<CertificateCreateWithoutTemplateInput, CertificateUncheckedCreateWithoutTemplateInput> | CertificateCreateWithoutTemplateInput[] | CertificateUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: CertificateCreateOrConnectWithoutTemplateInput | CertificateCreateOrConnectWithoutTemplateInput[]
    createMany?: CertificateCreateManyTemplateInputEnvelope
    connect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
  }

  export type ShipmentProductCreateNestedManyWithoutTemplateInput = {
    create?: XOR<ShipmentProductCreateWithoutTemplateInput, ShipmentProductUncheckedCreateWithoutTemplateInput> | ShipmentProductCreateWithoutTemplateInput[] | ShipmentProductUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: ShipmentProductCreateOrConnectWithoutTemplateInput | ShipmentProductCreateOrConnectWithoutTemplateInput[]
    createMany?: ShipmentProductCreateManyTemplateInputEnvelope
    connect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
  }

  export type CertificateUncheckedCreateNestedManyWithoutTemplateInput = {
    create?: XOR<CertificateCreateWithoutTemplateInput, CertificateUncheckedCreateWithoutTemplateInput> | CertificateCreateWithoutTemplateInput[] | CertificateUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: CertificateCreateOrConnectWithoutTemplateInput | CertificateCreateOrConnectWithoutTemplateInput[]
    createMany?: CertificateCreateManyTemplateInputEnvelope
    connect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
  }

  export type ShipmentProductUncheckedCreateNestedManyWithoutTemplateInput = {
    create?: XOR<ShipmentProductCreateWithoutTemplateInput, ShipmentProductUncheckedCreateWithoutTemplateInput> | ShipmentProductCreateWithoutTemplateInput[] | ShipmentProductUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: ShipmentProductCreateOrConnectWithoutTemplateInput | ShipmentProductCreateOrConnectWithoutTemplateInput[]
    createMany?: ShipmentProductCreateManyTemplateInputEnvelope
    connect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
  }

  export type CertificateUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<CertificateCreateWithoutTemplateInput, CertificateUncheckedCreateWithoutTemplateInput> | CertificateCreateWithoutTemplateInput[] | CertificateUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: CertificateCreateOrConnectWithoutTemplateInput | CertificateCreateOrConnectWithoutTemplateInput[]
    upsert?: CertificateUpsertWithWhereUniqueWithoutTemplateInput | CertificateUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: CertificateCreateManyTemplateInputEnvelope
    set?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    disconnect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    delete?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    connect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    update?: CertificateUpdateWithWhereUniqueWithoutTemplateInput | CertificateUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: CertificateUpdateManyWithWhereWithoutTemplateInput | CertificateUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: CertificateScalarWhereInput | CertificateScalarWhereInput[]
  }

  export type ShipmentProductUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<ShipmentProductCreateWithoutTemplateInput, ShipmentProductUncheckedCreateWithoutTemplateInput> | ShipmentProductCreateWithoutTemplateInput[] | ShipmentProductUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: ShipmentProductCreateOrConnectWithoutTemplateInput | ShipmentProductCreateOrConnectWithoutTemplateInput[]
    upsert?: ShipmentProductUpsertWithWhereUniqueWithoutTemplateInput | ShipmentProductUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: ShipmentProductCreateManyTemplateInputEnvelope
    set?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    disconnect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    delete?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    connect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    update?: ShipmentProductUpdateWithWhereUniqueWithoutTemplateInput | ShipmentProductUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: ShipmentProductUpdateManyWithWhereWithoutTemplateInput | ShipmentProductUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: ShipmentProductScalarWhereInput | ShipmentProductScalarWhereInput[]
  }

  export type CertificateUncheckedUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<CertificateCreateWithoutTemplateInput, CertificateUncheckedCreateWithoutTemplateInput> | CertificateCreateWithoutTemplateInput[] | CertificateUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: CertificateCreateOrConnectWithoutTemplateInput | CertificateCreateOrConnectWithoutTemplateInput[]
    upsert?: CertificateUpsertWithWhereUniqueWithoutTemplateInput | CertificateUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: CertificateCreateManyTemplateInputEnvelope
    set?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    disconnect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    delete?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    connect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    update?: CertificateUpdateWithWhereUniqueWithoutTemplateInput | CertificateUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: CertificateUpdateManyWithWhereWithoutTemplateInput | CertificateUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: CertificateScalarWhereInput | CertificateScalarWhereInput[]
  }

  export type ShipmentProductUncheckedUpdateManyWithoutTemplateNestedInput = {
    create?: XOR<ShipmentProductCreateWithoutTemplateInput, ShipmentProductUncheckedCreateWithoutTemplateInput> | ShipmentProductCreateWithoutTemplateInput[] | ShipmentProductUncheckedCreateWithoutTemplateInput[]
    connectOrCreate?: ShipmentProductCreateOrConnectWithoutTemplateInput | ShipmentProductCreateOrConnectWithoutTemplateInput[]
    upsert?: ShipmentProductUpsertWithWhereUniqueWithoutTemplateInput | ShipmentProductUpsertWithWhereUniqueWithoutTemplateInput[]
    createMany?: ShipmentProductCreateManyTemplateInputEnvelope
    set?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    disconnect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    delete?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    connect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    update?: ShipmentProductUpdateWithWhereUniqueWithoutTemplateInput | ShipmentProductUpdateWithWhereUniqueWithoutTemplateInput[]
    updateMany?: ShipmentProductUpdateManyWithWhereWithoutTemplateInput | ShipmentProductUpdateManyWithWhereWithoutTemplateInput[]
    deleteMany?: ShipmentProductScalarWhereInput | ShipmentProductScalarWhereInput[]
  }

  export type ProductTemplateCreateNestedOneWithoutCertificatesInput = {
    create?: XOR<ProductTemplateCreateWithoutCertificatesInput, ProductTemplateUncheckedCreateWithoutCertificatesInput>
    connectOrCreate?: ProductTemplateCreateOrConnectWithoutCertificatesInput
    connect?: ProductTemplateWhereUniqueInput
  }

  export type ProductTemplateUpdateOneRequiredWithoutCertificatesNestedInput = {
    create?: XOR<ProductTemplateCreateWithoutCertificatesInput, ProductTemplateUncheckedCreateWithoutCertificatesInput>
    connectOrCreate?: ProductTemplateCreateOrConnectWithoutCertificatesInput
    upsert?: ProductTemplateUpsertWithoutCertificatesInput
    connect?: ProductTemplateWhereUniqueInput
    update?: XOR<XOR<ProductTemplateUpdateToOneWithWhereWithoutCertificatesInput, ProductTemplateUpdateWithoutCertificatesInput>, ProductTemplateUncheckedUpdateWithoutCertificatesInput>
  }

  export type ShipmentProductCreateNestedManyWithoutShipmentInput = {
    create?: XOR<ShipmentProductCreateWithoutShipmentInput, ShipmentProductUncheckedCreateWithoutShipmentInput> | ShipmentProductCreateWithoutShipmentInput[] | ShipmentProductUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: ShipmentProductCreateOrConnectWithoutShipmentInput | ShipmentProductCreateOrConnectWithoutShipmentInput[]
    createMany?: ShipmentProductCreateManyShipmentInputEnvelope
    connect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
  }

  export type ShipmentScanCreateNestedManyWithoutShipmentTaskInput = {
    create?: XOR<ShipmentScanCreateWithoutShipmentTaskInput, ShipmentScanUncheckedCreateWithoutShipmentTaskInput> | ShipmentScanCreateWithoutShipmentTaskInput[] | ShipmentScanUncheckedCreateWithoutShipmentTaskInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutShipmentTaskInput | ShipmentScanCreateOrConnectWithoutShipmentTaskInput[]
    createMany?: ShipmentScanCreateManyShipmentTaskInputEnvelope
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
  }

  export type ShipmentProductUncheckedCreateNestedManyWithoutShipmentInput = {
    create?: XOR<ShipmentProductCreateWithoutShipmentInput, ShipmentProductUncheckedCreateWithoutShipmentInput> | ShipmentProductCreateWithoutShipmentInput[] | ShipmentProductUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: ShipmentProductCreateOrConnectWithoutShipmentInput | ShipmentProductCreateOrConnectWithoutShipmentInput[]
    createMany?: ShipmentProductCreateManyShipmentInputEnvelope
    connect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
  }

  export type ShipmentScanUncheckedCreateNestedManyWithoutShipmentTaskInput = {
    create?: XOR<ShipmentScanCreateWithoutShipmentTaskInput, ShipmentScanUncheckedCreateWithoutShipmentTaskInput> | ShipmentScanCreateWithoutShipmentTaskInput[] | ShipmentScanUncheckedCreateWithoutShipmentTaskInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutShipmentTaskInput | ShipmentScanCreateOrConnectWithoutShipmentTaskInput[]
    createMany?: ShipmentScanCreateManyShipmentTaskInputEnvelope
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumCurrencyFieldUpdateOperationsInput = {
    set?: $Enums.Currency
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type EnumCollectStatusFieldUpdateOperationsInput = {
    set?: $Enums.CollectStatus
  }

  export type EnumShipStatusFieldUpdateOperationsInput = {
    set?: $Enums.ShipStatus
  }

  export type ShipmentProductUpdateManyWithoutShipmentNestedInput = {
    create?: XOR<ShipmentProductCreateWithoutShipmentInput, ShipmentProductUncheckedCreateWithoutShipmentInput> | ShipmentProductCreateWithoutShipmentInput[] | ShipmentProductUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: ShipmentProductCreateOrConnectWithoutShipmentInput | ShipmentProductCreateOrConnectWithoutShipmentInput[]
    upsert?: ShipmentProductUpsertWithWhereUniqueWithoutShipmentInput | ShipmentProductUpsertWithWhereUniqueWithoutShipmentInput[]
    createMany?: ShipmentProductCreateManyShipmentInputEnvelope
    set?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    disconnect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    delete?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    connect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    update?: ShipmentProductUpdateWithWhereUniqueWithoutShipmentInput | ShipmentProductUpdateWithWhereUniqueWithoutShipmentInput[]
    updateMany?: ShipmentProductUpdateManyWithWhereWithoutShipmentInput | ShipmentProductUpdateManyWithWhereWithoutShipmentInput[]
    deleteMany?: ShipmentProductScalarWhereInput | ShipmentProductScalarWhereInput[]
  }

  export type ShipmentScanUpdateManyWithoutShipmentTaskNestedInput = {
    create?: XOR<ShipmentScanCreateWithoutShipmentTaskInput, ShipmentScanUncheckedCreateWithoutShipmentTaskInput> | ShipmentScanCreateWithoutShipmentTaskInput[] | ShipmentScanUncheckedCreateWithoutShipmentTaskInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutShipmentTaskInput | ShipmentScanCreateOrConnectWithoutShipmentTaskInput[]
    upsert?: ShipmentScanUpsertWithWhereUniqueWithoutShipmentTaskInput | ShipmentScanUpsertWithWhereUniqueWithoutShipmentTaskInput[]
    createMany?: ShipmentScanCreateManyShipmentTaskInputEnvelope
    set?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    disconnect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    delete?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    update?: ShipmentScanUpdateWithWhereUniqueWithoutShipmentTaskInput | ShipmentScanUpdateWithWhereUniqueWithoutShipmentTaskInput[]
    updateMany?: ShipmentScanUpdateManyWithWhereWithoutShipmentTaskInput | ShipmentScanUpdateManyWithWhereWithoutShipmentTaskInput[]
    deleteMany?: ShipmentScanScalarWhereInput | ShipmentScanScalarWhereInput[]
  }

  export type ShipmentProductUncheckedUpdateManyWithoutShipmentNestedInput = {
    create?: XOR<ShipmentProductCreateWithoutShipmentInput, ShipmentProductUncheckedCreateWithoutShipmentInput> | ShipmentProductCreateWithoutShipmentInput[] | ShipmentProductUncheckedCreateWithoutShipmentInput[]
    connectOrCreate?: ShipmentProductCreateOrConnectWithoutShipmentInput | ShipmentProductCreateOrConnectWithoutShipmentInput[]
    upsert?: ShipmentProductUpsertWithWhereUniqueWithoutShipmentInput | ShipmentProductUpsertWithWhereUniqueWithoutShipmentInput[]
    createMany?: ShipmentProductCreateManyShipmentInputEnvelope
    set?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    disconnect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    delete?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    connect?: ShipmentProductWhereUniqueInput | ShipmentProductWhereUniqueInput[]
    update?: ShipmentProductUpdateWithWhereUniqueWithoutShipmentInput | ShipmentProductUpdateWithWhereUniqueWithoutShipmentInput[]
    updateMany?: ShipmentProductUpdateManyWithWhereWithoutShipmentInput | ShipmentProductUpdateManyWithWhereWithoutShipmentInput[]
    deleteMany?: ShipmentProductScalarWhereInput | ShipmentProductScalarWhereInput[]
  }

  export type ShipmentScanUncheckedUpdateManyWithoutShipmentTaskNestedInput = {
    create?: XOR<ShipmentScanCreateWithoutShipmentTaskInput, ShipmentScanUncheckedCreateWithoutShipmentTaskInput> | ShipmentScanCreateWithoutShipmentTaskInput[] | ShipmentScanUncheckedCreateWithoutShipmentTaskInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutShipmentTaskInput | ShipmentScanCreateOrConnectWithoutShipmentTaskInput[]
    upsert?: ShipmentScanUpsertWithWhereUniqueWithoutShipmentTaskInput | ShipmentScanUpsertWithWhereUniqueWithoutShipmentTaskInput[]
    createMany?: ShipmentScanCreateManyShipmentTaskInputEnvelope
    set?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    disconnect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    delete?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    update?: ShipmentScanUpdateWithWhereUniqueWithoutShipmentTaskInput | ShipmentScanUpdateWithWhereUniqueWithoutShipmentTaskInput[]
    updateMany?: ShipmentScanUpdateManyWithWhereWithoutShipmentTaskInput | ShipmentScanUpdateManyWithWhereWithoutShipmentTaskInput[]
    deleteMany?: ShipmentScanScalarWhereInput | ShipmentScanScalarWhereInput[]
  }

  export type ShipmentTaskCreateNestedOneWithoutProductsInput = {
    create?: XOR<ShipmentTaskCreateWithoutProductsInput, ShipmentTaskUncheckedCreateWithoutProductsInput>
    connectOrCreate?: ShipmentTaskCreateOrConnectWithoutProductsInput
    connect?: ShipmentTaskWhereUniqueInput
  }

  export type ProductTemplateCreateNestedOneWithoutProductsInput = {
    create?: XOR<ProductTemplateCreateWithoutProductsInput, ProductTemplateUncheckedCreateWithoutProductsInput>
    connectOrCreate?: ProductTemplateCreateOrConnectWithoutProductsInput
    connect?: ProductTemplateWhereUniqueInput
  }

  export type ShipmentScanCreateNestedManyWithoutShipmentProductInput = {
    create?: XOR<ShipmentScanCreateWithoutShipmentProductInput, ShipmentScanUncheckedCreateWithoutShipmentProductInput> | ShipmentScanCreateWithoutShipmentProductInput[] | ShipmentScanUncheckedCreateWithoutShipmentProductInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutShipmentProductInput | ShipmentScanCreateOrConnectWithoutShipmentProductInput[]
    createMany?: ShipmentScanCreateManyShipmentProductInputEnvelope
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
  }

  export type ShipmentScanUncheckedCreateNestedManyWithoutShipmentProductInput = {
    create?: XOR<ShipmentScanCreateWithoutShipmentProductInput, ShipmentScanUncheckedCreateWithoutShipmentProductInput> | ShipmentScanCreateWithoutShipmentProductInput[] | ShipmentScanUncheckedCreateWithoutShipmentProductInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutShipmentProductInput | ShipmentScanCreateOrConnectWithoutShipmentProductInput[]
    createMany?: ShipmentScanCreateManyShipmentProductInputEnvelope
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ShipmentTaskUpdateOneRequiredWithoutProductsNestedInput = {
    create?: XOR<ShipmentTaskCreateWithoutProductsInput, ShipmentTaskUncheckedCreateWithoutProductsInput>
    connectOrCreate?: ShipmentTaskCreateOrConnectWithoutProductsInput
    upsert?: ShipmentTaskUpsertWithoutProductsInput
    connect?: ShipmentTaskWhereUniqueInput
    update?: XOR<XOR<ShipmentTaskUpdateToOneWithWhereWithoutProductsInput, ShipmentTaskUpdateWithoutProductsInput>, ShipmentTaskUncheckedUpdateWithoutProductsInput>
  }

  export type ProductTemplateUpdateOneRequiredWithoutProductsNestedInput = {
    create?: XOR<ProductTemplateCreateWithoutProductsInput, ProductTemplateUncheckedCreateWithoutProductsInput>
    connectOrCreate?: ProductTemplateCreateOrConnectWithoutProductsInput
    upsert?: ProductTemplateUpsertWithoutProductsInput
    connect?: ProductTemplateWhereUniqueInput
    update?: XOR<XOR<ProductTemplateUpdateToOneWithWhereWithoutProductsInput, ProductTemplateUpdateWithoutProductsInput>, ProductTemplateUncheckedUpdateWithoutProductsInput>
  }

  export type ShipmentScanUpdateManyWithoutShipmentProductNestedInput = {
    create?: XOR<ShipmentScanCreateWithoutShipmentProductInput, ShipmentScanUncheckedCreateWithoutShipmentProductInput> | ShipmentScanCreateWithoutShipmentProductInput[] | ShipmentScanUncheckedCreateWithoutShipmentProductInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutShipmentProductInput | ShipmentScanCreateOrConnectWithoutShipmentProductInput[]
    upsert?: ShipmentScanUpsertWithWhereUniqueWithoutShipmentProductInput | ShipmentScanUpsertWithWhereUniqueWithoutShipmentProductInput[]
    createMany?: ShipmentScanCreateManyShipmentProductInputEnvelope
    set?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    disconnect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    delete?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    update?: ShipmentScanUpdateWithWhereUniqueWithoutShipmentProductInput | ShipmentScanUpdateWithWhereUniqueWithoutShipmentProductInput[]
    updateMany?: ShipmentScanUpdateManyWithWhereWithoutShipmentProductInput | ShipmentScanUpdateManyWithWhereWithoutShipmentProductInput[]
    deleteMany?: ShipmentScanScalarWhereInput | ShipmentScanScalarWhereInput[]
  }

  export type ShipmentScanUncheckedUpdateManyWithoutShipmentProductNestedInput = {
    create?: XOR<ShipmentScanCreateWithoutShipmentProductInput, ShipmentScanUncheckedCreateWithoutShipmentProductInput> | ShipmentScanCreateWithoutShipmentProductInput[] | ShipmentScanUncheckedCreateWithoutShipmentProductInput[]
    connectOrCreate?: ShipmentScanCreateOrConnectWithoutShipmentProductInput | ShipmentScanCreateOrConnectWithoutShipmentProductInput[]
    upsert?: ShipmentScanUpsertWithWhereUniqueWithoutShipmentProductInput | ShipmentScanUpsertWithWhereUniqueWithoutShipmentProductInput[]
    createMany?: ShipmentScanCreateManyShipmentProductInputEnvelope
    set?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    disconnect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    delete?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    connect?: ShipmentScanWhereUniqueInput | ShipmentScanWhereUniqueInput[]
    update?: ShipmentScanUpdateWithWhereUniqueWithoutShipmentProductInput | ShipmentScanUpdateWithWhereUniqueWithoutShipmentProductInput[]
    updateMany?: ShipmentScanUpdateManyWithWhereWithoutShipmentProductInput | ShipmentScanUpdateManyWithWhereWithoutShipmentProductInput[]
    deleteMany?: ShipmentScanScalarWhereInput | ShipmentScanScalarWhereInput[]
  }

  export type ShipmentTaskCreateNestedOneWithoutScansInput = {
    create?: XOR<ShipmentTaskCreateWithoutScansInput, ShipmentTaskUncheckedCreateWithoutScansInput>
    connectOrCreate?: ShipmentTaskCreateOrConnectWithoutScansInput
    connect?: ShipmentTaskWhereUniqueInput
  }

  export type ShipmentProductCreateNestedOneWithoutScansInput = {
    create?: XOR<ShipmentProductCreateWithoutScansInput, ShipmentProductUncheckedCreateWithoutScansInput>
    connectOrCreate?: ShipmentProductCreateOrConnectWithoutScansInput
    connect?: ShipmentProductWhereUniqueInput
  }

  export type CodesCreateNestedOneWithoutScansInput = {
    create?: XOR<CodesCreateWithoutScansInput, CodesUncheckedCreateWithoutScansInput>
    connectOrCreate?: CodesCreateOrConnectWithoutScansInput
    connect?: CodesWhereUniqueInput
  }

  export type ShipmentTaskUpdateOneRequiredWithoutScansNestedInput = {
    create?: XOR<ShipmentTaskCreateWithoutScansInput, ShipmentTaskUncheckedCreateWithoutScansInput>
    connectOrCreate?: ShipmentTaskCreateOrConnectWithoutScansInput
    upsert?: ShipmentTaskUpsertWithoutScansInput
    connect?: ShipmentTaskWhereUniqueInput
    update?: XOR<XOR<ShipmentTaskUpdateToOneWithWhereWithoutScansInput, ShipmentTaskUpdateWithoutScansInput>, ShipmentTaskUncheckedUpdateWithoutScansInput>
  }

  export type ShipmentProductUpdateOneRequiredWithoutScansNestedInput = {
    create?: XOR<ShipmentProductCreateWithoutScansInput, ShipmentProductUncheckedCreateWithoutScansInput>
    connectOrCreate?: ShipmentProductCreateOrConnectWithoutScansInput
    upsert?: ShipmentProductUpsertWithoutScansInput
    connect?: ShipmentProductWhereUniqueInput
    update?: XOR<XOR<ShipmentProductUpdateToOneWithWhereWithoutScansInput, ShipmentProductUpdateWithoutScansInput>, ShipmentProductUncheckedUpdateWithoutScansInput>
  }

  export type CodesUpdateOneRequiredWithoutScansNestedInput = {
    create?: XOR<CodesCreateWithoutScansInput, CodesUncheckedCreateWithoutScansInput>
    connectOrCreate?: CodesCreateOrConnectWithoutScansInput
    upsert?: CodesUpsertWithoutScansInput
    connect?: CodesWhereUniqueInput
    update?: XOR<XOR<CodesUpdateToOneWithWhereWithoutScansInput, CodesUpdateWithoutScansInput>, CodesUncheckedUpdateWithoutScansInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedEnumReportStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusFilter<$PrismaModel> | $Enums.ReportStatus
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumReportStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReportStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportStatusFilter<$PrismaModel>
    _max?: NestedEnumReportStatusFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumCodeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CodeStatus | EnumCodeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCodeStatusFilter<$PrismaModel> | $Enums.CodeStatus
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedEnumCodeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CodeStatus | EnumCodeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CodeStatus[] | ListEnumCodeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCodeStatusWithAggregatesFilter<$PrismaModel> | $Enums.CodeStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCodeStatusFilter<$PrismaModel>
    _max?: NestedEnumCodeStatusFilter<$PrismaModel>
  }

  export type NestedEnumCurrencyFilter<$PrismaModel = never> = {
    equals?: $Enums.Currency | EnumCurrencyFieldRefInput<$PrismaModel>
    in?: $Enums.Currency[] | ListEnumCurrencyFieldRefInput<$PrismaModel>
    notIn?: $Enums.Currency[] | ListEnumCurrencyFieldRefInput<$PrismaModel>
    not?: NestedEnumCurrencyFilter<$PrismaModel> | $Enums.Currency
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumCollectStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.CollectStatus | EnumCollectStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CollectStatus[] | ListEnumCollectStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CollectStatus[] | ListEnumCollectStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCollectStatusFilter<$PrismaModel> | $Enums.CollectStatus
  }

  export type NestedEnumShipStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ShipStatus | EnumShipStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ShipStatus[] | ListEnumShipStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ShipStatus[] | ListEnumShipStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumShipStatusFilter<$PrismaModel> | $Enums.ShipStatus
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumCurrencyWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Currency | EnumCurrencyFieldRefInput<$PrismaModel>
    in?: $Enums.Currency[] | ListEnumCurrencyFieldRefInput<$PrismaModel>
    notIn?: $Enums.Currency[] | ListEnumCurrencyFieldRefInput<$PrismaModel>
    not?: NestedEnumCurrencyWithAggregatesFilter<$PrismaModel> | $Enums.Currency
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCurrencyFilter<$PrismaModel>
    _max?: NestedEnumCurrencyFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumCollectStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.CollectStatus | EnumCollectStatusFieldRefInput<$PrismaModel>
    in?: $Enums.CollectStatus[] | ListEnumCollectStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.CollectStatus[] | ListEnumCollectStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumCollectStatusWithAggregatesFilter<$PrismaModel> | $Enums.CollectStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumCollectStatusFilter<$PrismaModel>
    _max?: NestedEnumCollectStatusFilter<$PrismaModel>
  }

  export type NestedEnumShipStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ShipStatus | EnumShipStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ShipStatus[] | ListEnumShipStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ShipStatus[] | ListEnumShipStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumShipStatusWithAggregatesFilter<$PrismaModel> | $Enums.ShipStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumShipStatusFilter<$PrismaModel>
    _max?: NestedEnumShipStatusFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type CodesCreateWithoutReportInput = {
    id?: string
    code: string
    gtin: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    scans?: ShipmentScanCreateNestedManyWithoutCodeInput
  }

  export type CodesUncheckedCreateWithoutReportInput = {
    id?: string
    code: string
    gtin: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    scans?: ShipmentScanUncheckedCreateNestedManyWithoutCodeInput
  }

  export type CodesCreateOrConnectWithoutReportInput = {
    where: CodesWhereUniqueInput
    create: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput>
  }

  export type CodesCreateManyReportInputEnvelope = {
    data: CodesCreateManyReportInput | CodesCreateManyReportInput[]
    skipDuplicates?: boolean
  }

  export type CodesUpsertWithWhereUniqueWithoutReportInput = {
    where: CodesWhereUniqueInput
    update: XOR<CodesUpdateWithoutReportInput, CodesUncheckedUpdateWithoutReportInput>
    create: XOR<CodesCreateWithoutReportInput, CodesUncheckedCreateWithoutReportInput>
  }

  export type CodesUpdateWithWhereUniqueWithoutReportInput = {
    where: CodesWhereUniqueInput
    data: XOR<CodesUpdateWithoutReportInput, CodesUncheckedUpdateWithoutReportInput>
  }

  export type CodesUpdateManyWithWhereWithoutReportInput = {
    where: CodesScalarWhereInput
    data: XOR<CodesUpdateManyMutationInput, CodesUncheckedUpdateManyWithoutReportInput>
  }

  export type CodesScalarWhereInput = {
    AND?: CodesScalarWhereInput | CodesScalarWhereInput[]
    OR?: CodesScalarWhereInput[]
    NOT?: CodesScalarWhereInput | CodesScalarWhereInput[]
    id?: StringFilter<"Codes"> | string
    code?: StringFilter<"Codes"> | string
    gtin?: StringFilter<"Codes"> | string
    boxNumber?: IntNullableFilter<"Codes"> | number | null
    boxLabel?: StringNullableFilter<"Codes"> | string | null
    palletNumber?: IntNullableFilter<"Codes"> | number | null
    palletLabel?: StringNullableFilter<"Codes"> | string | null
    status?: EnumCodeStatusFilter<"Codes"> | $Enums.CodeStatus
    reportId?: StringFilter<"Codes"> | string
  }

  export type ReportsCreateWithoutCodesInput = {
    id?: string
    startDate: Date | string
    endDate: Date | string
    gtin: string
    manufactureDate: string
    bbd: string
    batch: string
    name: string
    description: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ReportsUncheckedCreateWithoutCodesInput = {
    id?: string
    startDate: Date | string
    endDate: Date | string
    gtin: string
    manufactureDate: string
    bbd: string
    batch: string
    name: string
    description: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ReportsCreateOrConnectWithoutCodesInput = {
    where: ReportsWhereUniqueInput
    create: XOR<ReportsCreateWithoutCodesInput, ReportsUncheckedCreateWithoutCodesInput>
  }

  export type ShipmentScanCreateWithoutCodeInput = {
    id?: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
    shipmentTask: ShipmentTaskCreateNestedOneWithoutScansInput
    shipmentProduct: ShipmentProductCreateNestedOneWithoutScansInput
  }

  export type ShipmentScanUncheckedCreateWithoutCodeInput = {
    id?: string
    shipmentTaskId: string
    shipmentProductId: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
  }

  export type ShipmentScanCreateOrConnectWithoutCodeInput = {
    where: ShipmentScanWhereUniqueInput
    create: XOR<ShipmentScanCreateWithoutCodeInput, ShipmentScanUncheckedCreateWithoutCodeInput>
  }

  export type ShipmentScanCreateManyCodeInputEnvelope = {
    data: ShipmentScanCreateManyCodeInput | ShipmentScanCreateManyCodeInput[]
    skipDuplicates?: boolean
  }

  export type ReportsUpsertWithoutCodesInput = {
    update: XOR<ReportsUpdateWithoutCodesInput, ReportsUncheckedUpdateWithoutCodesInput>
    create: XOR<ReportsCreateWithoutCodesInput, ReportsUncheckedCreateWithoutCodesInput>
    where?: ReportsWhereInput
  }

  export type ReportsUpdateToOneWithWhereWithoutCodesInput = {
    where?: ReportsWhereInput
    data: XOR<ReportsUpdateWithoutCodesInput, ReportsUncheckedUpdateWithoutCodesInput>
  }

  export type ReportsUpdateWithoutCodesInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    gtin?: StringFieldUpdateOperationsInput | string
    manufactureDate?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportsUncheckedUpdateWithoutCodesInput = {
    id?: StringFieldUpdateOperationsInput | string
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    endDate?: DateTimeFieldUpdateOperationsInput | Date | string
    gtin?: StringFieldUpdateOperationsInput | string
    manufactureDate?: StringFieldUpdateOperationsInput | string
    bbd?: StringFieldUpdateOperationsInput | string
    batch?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShipmentScanUpsertWithWhereUniqueWithoutCodeInput = {
    where: ShipmentScanWhereUniqueInput
    update: XOR<ShipmentScanUpdateWithoutCodeInput, ShipmentScanUncheckedUpdateWithoutCodeInput>
    create: XOR<ShipmentScanCreateWithoutCodeInput, ShipmentScanUncheckedCreateWithoutCodeInput>
  }

  export type ShipmentScanUpdateWithWhereUniqueWithoutCodeInput = {
    where: ShipmentScanWhereUniqueInput
    data: XOR<ShipmentScanUpdateWithoutCodeInput, ShipmentScanUncheckedUpdateWithoutCodeInput>
  }

  export type ShipmentScanUpdateManyWithWhereWithoutCodeInput = {
    where: ShipmentScanScalarWhereInput
    data: XOR<ShipmentScanUpdateManyMutationInput, ShipmentScanUncheckedUpdateManyWithoutCodeInput>
  }

  export type ShipmentScanScalarWhereInput = {
    AND?: ShipmentScanScalarWhereInput | ShipmentScanScalarWhereInput[]
    OR?: ShipmentScanScalarWhereInput[]
    NOT?: ShipmentScanScalarWhereInput | ShipmentScanScalarWhereInput[]
    id?: StringFilter<"ShipmentScan"> | string
    shipmentTaskId?: StringFilter<"ShipmentScan"> | string
    shipmentProductId?: StringFilter<"ShipmentScan"> | string
    codeId?: StringFilter<"ShipmentScan"> | string
    createdAt?: DateTimeFilter<"ShipmentScan"> | Date | string
    deletedAt?: DateTimeNullableFilter<"ShipmentScan"> | Date | string | null
  }

  export type CertificateCreateWithoutTemplateInput = {
    id?: string
    type: string
    number: string
    certificateDate: Date | string
  }

  export type CertificateUncheckedCreateWithoutTemplateInput = {
    id?: string
    type: string
    number: string
    certificateDate: Date | string
  }

  export type CertificateCreateOrConnectWithoutTemplateInput = {
    where: CertificateWhereUniqueInput
    create: XOR<CertificateCreateWithoutTemplateInput, CertificateUncheckedCreateWithoutTemplateInput>
  }

  export type CertificateCreateManyTemplateInputEnvelope = {
    data: CertificateCreateManyTemplateInput | CertificateCreateManyTemplateInput[]
    skipDuplicates?: boolean
  }

  export type ShipmentProductCreateWithoutTemplateInput = {
    id?: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
    shipment: ShipmentTaskCreateNestedOneWithoutProductsInput
    scans?: ShipmentScanCreateNestedManyWithoutShipmentProductInput
  }

  export type ShipmentProductUncheckedCreateWithoutTemplateInput = {
    id?: string
    shipmentId: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
    scans?: ShipmentScanUncheckedCreateNestedManyWithoutShipmentProductInput
  }

  export type ShipmentProductCreateOrConnectWithoutTemplateInput = {
    where: ShipmentProductWhereUniqueInput
    create: XOR<ShipmentProductCreateWithoutTemplateInput, ShipmentProductUncheckedCreateWithoutTemplateInput>
  }

  export type ShipmentProductCreateManyTemplateInputEnvelope = {
    data: ShipmentProductCreateManyTemplateInput | ShipmentProductCreateManyTemplateInput[]
    skipDuplicates?: boolean
  }

  export type CertificateUpsertWithWhereUniqueWithoutTemplateInput = {
    where: CertificateWhereUniqueInput
    update: XOR<CertificateUpdateWithoutTemplateInput, CertificateUncheckedUpdateWithoutTemplateInput>
    create: XOR<CertificateCreateWithoutTemplateInput, CertificateUncheckedCreateWithoutTemplateInput>
  }

  export type CertificateUpdateWithWhereUniqueWithoutTemplateInput = {
    where: CertificateWhereUniqueInput
    data: XOR<CertificateUpdateWithoutTemplateInput, CertificateUncheckedUpdateWithoutTemplateInput>
  }

  export type CertificateUpdateManyWithWhereWithoutTemplateInput = {
    where: CertificateScalarWhereInput
    data: XOR<CertificateUpdateManyMutationInput, CertificateUncheckedUpdateManyWithoutTemplateInput>
  }

  export type CertificateScalarWhereInput = {
    AND?: CertificateScalarWhereInput | CertificateScalarWhereInput[]
    OR?: CertificateScalarWhereInput[]
    NOT?: CertificateScalarWhereInput | CertificateScalarWhereInput[]
    id?: StringFilter<"Certificate"> | string
    type?: StringFilter<"Certificate"> | string
    number?: StringFilter<"Certificate"> | string
    certificateDate?: DateTimeFilter<"Certificate"> | Date | string
    templateId?: StringFilter<"Certificate"> | string
  }

  export type ShipmentProductUpsertWithWhereUniqueWithoutTemplateInput = {
    where: ShipmentProductWhereUniqueInput
    update: XOR<ShipmentProductUpdateWithoutTemplateInput, ShipmentProductUncheckedUpdateWithoutTemplateInput>
    create: XOR<ShipmentProductCreateWithoutTemplateInput, ShipmentProductUncheckedCreateWithoutTemplateInput>
  }

  export type ShipmentProductUpdateWithWhereUniqueWithoutTemplateInput = {
    where: ShipmentProductWhereUniqueInput
    data: XOR<ShipmentProductUpdateWithoutTemplateInput, ShipmentProductUncheckedUpdateWithoutTemplateInput>
  }

  export type ShipmentProductUpdateManyWithWhereWithoutTemplateInput = {
    where: ShipmentProductScalarWhereInput
    data: XOR<ShipmentProductUpdateManyMutationInput, ShipmentProductUncheckedUpdateManyWithoutTemplateInput>
  }

  export type ShipmentProductScalarWhereInput = {
    AND?: ShipmentProductScalarWhereInput | ShipmentProductScalarWhereInput[]
    OR?: ShipmentProductScalarWhereInput[]
    NOT?: ShipmentProductScalarWhereInput | ShipmentProductScalarWhereInput[]
    id?: StringFilter<"ShipmentProduct"> | string
    shipmentId?: StringFilter<"ShipmentProduct"> | string
    templateId?: StringFilter<"ShipmentProduct"> | string
    cost?: FloatFilter<"ShipmentProduct"> | number
    tax?: FloatFilter<"ShipmentProduct"> | number
    currency?: StringFilter<"ShipmentProduct"> | string
    plannedQty?: IntFilter<"ShipmentProduct"> | number
  }

  export type ProductTemplateCreateWithoutCertificatesInput = {
    id?: string
    gtin: string
    name: string
    description?: string | null
    manufactureDate?: string | null
    bbd?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ShipmentProductCreateNestedManyWithoutTemplateInput
  }

  export type ProductTemplateUncheckedCreateWithoutCertificatesInput = {
    id?: string
    gtin: string
    name: string
    description?: string | null
    manufactureDate?: string | null
    bbd?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ShipmentProductUncheckedCreateNestedManyWithoutTemplateInput
  }

  export type ProductTemplateCreateOrConnectWithoutCertificatesInput = {
    where: ProductTemplateWhereUniqueInput
    create: XOR<ProductTemplateCreateWithoutCertificatesInput, ProductTemplateUncheckedCreateWithoutCertificatesInput>
  }

  export type ProductTemplateUpsertWithoutCertificatesInput = {
    update: XOR<ProductTemplateUpdateWithoutCertificatesInput, ProductTemplateUncheckedUpdateWithoutCertificatesInput>
    create: XOR<ProductTemplateCreateWithoutCertificatesInput, ProductTemplateUncheckedCreateWithoutCertificatesInput>
    where?: ProductTemplateWhereInput
  }

  export type ProductTemplateUpdateToOneWithWhereWithoutCertificatesInput = {
    where?: ProductTemplateWhereInput
    data: XOR<ProductTemplateUpdateWithoutCertificatesInput, ProductTemplateUncheckedUpdateWithoutCertificatesInput>
  }

  export type ProductTemplateUpdateWithoutCertificatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    manufactureDate?: NullableStringFieldUpdateOperationsInput | string | null
    bbd?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ShipmentProductUpdateManyWithoutTemplateNestedInput
  }

  export type ProductTemplateUncheckedUpdateWithoutCertificatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    manufactureDate?: NullableStringFieldUpdateOperationsInput | string | null
    bbd?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ShipmentProductUncheckedUpdateManyWithoutTemplateNestedInput
  }

  export type ShipmentProductCreateWithoutShipmentInput = {
    id?: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
    template: ProductTemplateCreateNestedOneWithoutProductsInput
    scans?: ShipmentScanCreateNestedManyWithoutShipmentProductInput
  }

  export type ShipmentProductUncheckedCreateWithoutShipmentInput = {
    id?: string
    templateId: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
    scans?: ShipmentScanUncheckedCreateNestedManyWithoutShipmentProductInput
  }

  export type ShipmentProductCreateOrConnectWithoutShipmentInput = {
    where: ShipmentProductWhereUniqueInput
    create: XOR<ShipmentProductCreateWithoutShipmentInput, ShipmentProductUncheckedCreateWithoutShipmentInput>
  }

  export type ShipmentProductCreateManyShipmentInputEnvelope = {
    data: ShipmentProductCreateManyShipmentInput | ShipmentProductCreateManyShipmentInput[]
    skipDuplicates?: boolean
  }

  export type ShipmentScanCreateWithoutShipmentTaskInput = {
    id?: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
    shipmentProduct: ShipmentProductCreateNestedOneWithoutScansInput
    code: CodesCreateNestedOneWithoutScansInput
  }

  export type ShipmentScanUncheckedCreateWithoutShipmentTaskInput = {
    id?: string
    shipmentProductId: string
    codeId: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
  }

  export type ShipmentScanCreateOrConnectWithoutShipmentTaskInput = {
    where: ShipmentScanWhereUniqueInput
    create: XOR<ShipmentScanCreateWithoutShipmentTaskInput, ShipmentScanUncheckedCreateWithoutShipmentTaskInput>
  }

  export type ShipmentScanCreateManyShipmentTaskInputEnvelope = {
    data: ShipmentScanCreateManyShipmentTaskInput | ShipmentScanCreateManyShipmentTaskInput[]
    skipDuplicates?: boolean
  }

  export type ShipmentProductUpsertWithWhereUniqueWithoutShipmentInput = {
    where: ShipmentProductWhereUniqueInput
    update: XOR<ShipmentProductUpdateWithoutShipmentInput, ShipmentProductUncheckedUpdateWithoutShipmentInput>
    create: XOR<ShipmentProductCreateWithoutShipmentInput, ShipmentProductUncheckedCreateWithoutShipmentInput>
  }

  export type ShipmentProductUpdateWithWhereUniqueWithoutShipmentInput = {
    where: ShipmentProductWhereUniqueInput
    data: XOR<ShipmentProductUpdateWithoutShipmentInput, ShipmentProductUncheckedUpdateWithoutShipmentInput>
  }

  export type ShipmentProductUpdateManyWithWhereWithoutShipmentInput = {
    where: ShipmentProductScalarWhereInput
    data: XOR<ShipmentProductUpdateManyMutationInput, ShipmentProductUncheckedUpdateManyWithoutShipmentInput>
  }

  export type ShipmentScanUpsertWithWhereUniqueWithoutShipmentTaskInput = {
    where: ShipmentScanWhereUniqueInput
    update: XOR<ShipmentScanUpdateWithoutShipmentTaskInput, ShipmentScanUncheckedUpdateWithoutShipmentTaskInput>
    create: XOR<ShipmentScanCreateWithoutShipmentTaskInput, ShipmentScanUncheckedCreateWithoutShipmentTaskInput>
  }

  export type ShipmentScanUpdateWithWhereUniqueWithoutShipmentTaskInput = {
    where: ShipmentScanWhereUniqueInput
    data: XOR<ShipmentScanUpdateWithoutShipmentTaskInput, ShipmentScanUncheckedUpdateWithoutShipmentTaskInput>
  }

  export type ShipmentScanUpdateManyWithWhereWithoutShipmentTaskInput = {
    where: ShipmentScanScalarWhereInput
    data: XOR<ShipmentScanUpdateManyMutationInput, ShipmentScanUncheckedUpdateManyWithoutShipmentTaskInput>
  }

  export type ShipmentTaskCreateWithoutProductsInput = {
    id?: string
    group: string
    shippingDoc: string
    nomerTn?: string | null
    country: string
    agent: number
    contract?: string | null
    currency: $Enums.Currency
    operationDate: Date | string
    plannedDate?: Date | string | null
    statusCollect?: $Enums.CollectStatus
    statusShip?: $Enums.ShipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    scans?: ShipmentScanCreateNestedManyWithoutShipmentTaskInput
  }

  export type ShipmentTaskUncheckedCreateWithoutProductsInput = {
    id?: string
    group: string
    shippingDoc: string
    nomerTn?: string | null
    country: string
    agent: number
    contract?: string | null
    currency: $Enums.Currency
    operationDate: Date | string
    plannedDate?: Date | string | null
    statusCollect?: $Enums.CollectStatus
    statusShip?: $Enums.ShipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    scans?: ShipmentScanUncheckedCreateNestedManyWithoutShipmentTaskInput
  }

  export type ShipmentTaskCreateOrConnectWithoutProductsInput = {
    where: ShipmentTaskWhereUniqueInput
    create: XOR<ShipmentTaskCreateWithoutProductsInput, ShipmentTaskUncheckedCreateWithoutProductsInput>
  }

  export type ProductTemplateCreateWithoutProductsInput = {
    id?: string
    gtin: string
    name: string
    description?: string | null
    manufactureDate?: string | null
    bbd?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    certificates?: CertificateCreateNestedManyWithoutTemplateInput
  }

  export type ProductTemplateUncheckedCreateWithoutProductsInput = {
    id?: string
    gtin: string
    name: string
    description?: string | null
    manufactureDate?: string | null
    bbd?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    certificates?: CertificateUncheckedCreateNestedManyWithoutTemplateInput
  }

  export type ProductTemplateCreateOrConnectWithoutProductsInput = {
    where: ProductTemplateWhereUniqueInput
    create: XOR<ProductTemplateCreateWithoutProductsInput, ProductTemplateUncheckedCreateWithoutProductsInput>
  }

  export type ShipmentScanCreateWithoutShipmentProductInput = {
    id?: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
    shipmentTask: ShipmentTaskCreateNestedOneWithoutScansInput
    code: CodesCreateNestedOneWithoutScansInput
  }

  export type ShipmentScanUncheckedCreateWithoutShipmentProductInput = {
    id?: string
    shipmentTaskId: string
    codeId: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
  }

  export type ShipmentScanCreateOrConnectWithoutShipmentProductInput = {
    where: ShipmentScanWhereUniqueInput
    create: XOR<ShipmentScanCreateWithoutShipmentProductInput, ShipmentScanUncheckedCreateWithoutShipmentProductInput>
  }

  export type ShipmentScanCreateManyShipmentProductInputEnvelope = {
    data: ShipmentScanCreateManyShipmentProductInput | ShipmentScanCreateManyShipmentProductInput[]
    skipDuplicates?: boolean
  }

  export type ShipmentTaskUpsertWithoutProductsInput = {
    update: XOR<ShipmentTaskUpdateWithoutProductsInput, ShipmentTaskUncheckedUpdateWithoutProductsInput>
    create: XOR<ShipmentTaskCreateWithoutProductsInput, ShipmentTaskUncheckedCreateWithoutProductsInput>
    where?: ShipmentTaskWhereInput
  }

  export type ShipmentTaskUpdateToOneWithWhereWithoutProductsInput = {
    where?: ShipmentTaskWhereInput
    data: XOR<ShipmentTaskUpdateWithoutProductsInput, ShipmentTaskUncheckedUpdateWithoutProductsInput>
  }

  export type ShipmentTaskUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    group?: StringFieldUpdateOperationsInput | string
    shippingDoc?: StringFieldUpdateOperationsInput | string
    nomerTn?: NullableStringFieldUpdateOperationsInput | string | null
    country?: StringFieldUpdateOperationsInput | string
    agent?: IntFieldUpdateOperationsInput | number
    contract?: NullableStringFieldUpdateOperationsInput | string | null
    currency?: EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency
    operationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    plannedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusCollect?: EnumCollectStatusFieldUpdateOperationsInput | $Enums.CollectStatus
    statusShip?: EnumShipStatusFieldUpdateOperationsInput | $Enums.ShipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scans?: ShipmentScanUpdateManyWithoutShipmentTaskNestedInput
  }

  export type ShipmentTaskUncheckedUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    group?: StringFieldUpdateOperationsInput | string
    shippingDoc?: StringFieldUpdateOperationsInput | string
    nomerTn?: NullableStringFieldUpdateOperationsInput | string | null
    country?: StringFieldUpdateOperationsInput | string
    agent?: IntFieldUpdateOperationsInput | number
    contract?: NullableStringFieldUpdateOperationsInput | string | null
    currency?: EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency
    operationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    plannedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusCollect?: EnumCollectStatusFieldUpdateOperationsInput | $Enums.CollectStatus
    statusShip?: EnumShipStatusFieldUpdateOperationsInput | $Enums.ShipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scans?: ShipmentScanUncheckedUpdateManyWithoutShipmentTaskNestedInput
  }

  export type ProductTemplateUpsertWithoutProductsInput = {
    update: XOR<ProductTemplateUpdateWithoutProductsInput, ProductTemplateUncheckedUpdateWithoutProductsInput>
    create: XOR<ProductTemplateCreateWithoutProductsInput, ProductTemplateUncheckedCreateWithoutProductsInput>
    where?: ProductTemplateWhereInput
  }

  export type ProductTemplateUpdateToOneWithWhereWithoutProductsInput = {
    where?: ProductTemplateWhereInput
    data: XOR<ProductTemplateUpdateWithoutProductsInput, ProductTemplateUncheckedUpdateWithoutProductsInput>
  }

  export type ProductTemplateUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    manufactureDate?: NullableStringFieldUpdateOperationsInput | string | null
    bbd?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    certificates?: CertificateUpdateManyWithoutTemplateNestedInput
  }

  export type ProductTemplateUncheckedUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    manufactureDate?: NullableStringFieldUpdateOperationsInput | string | null
    bbd?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    certificates?: CertificateUncheckedUpdateManyWithoutTemplateNestedInput
  }

  export type ShipmentScanUpsertWithWhereUniqueWithoutShipmentProductInput = {
    where: ShipmentScanWhereUniqueInput
    update: XOR<ShipmentScanUpdateWithoutShipmentProductInput, ShipmentScanUncheckedUpdateWithoutShipmentProductInput>
    create: XOR<ShipmentScanCreateWithoutShipmentProductInput, ShipmentScanUncheckedCreateWithoutShipmentProductInput>
  }

  export type ShipmentScanUpdateWithWhereUniqueWithoutShipmentProductInput = {
    where: ShipmentScanWhereUniqueInput
    data: XOR<ShipmentScanUpdateWithoutShipmentProductInput, ShipmentScanUncheckedUpdateWithoutShipmentProductInput>
  }

  export type ShipmentScanUpdateManyWithWhereWithoutShipmentProductInput = {
    where: ShipmentScanScalarWhereInput
    data: XOR<ShipmentScanUpdateManyMutationInput, ShipmentScanUncheckedUpdateManyWithoutShipmentProductInput>
  }

  export type ShipmentTaskCreateWithoutScansInput = {
    id?: string
    group: string
    shippingDoc: string
    nomerTn?: string | null
    country: string
    agent: number
    contract?: string | null
    currency: $Enums.Currency
    operationDate: Date | string
    plannedDate?: Date | string | null
    statusCollect?: $Enums.CollectStatus
    statusShip?: $Enums.ShipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ShipmentProductCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentTaskUncheckedCreateWithoutScansInput = {
    id?: string
    group: string
    shippingDoc: string
    nomerTn?: string | null
    country: string
    agent: number
    contract?: string | null
    currency: $Enums.Currency
    operationDate: Date | string
    plannedDate?: Date | string | null
    statusCollect?: $Enums.CollectStatus
    statusShip?: $Enums.ShipStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: ShipmentProductUncheckedCreateNestedManyWithoutShipmentInput
  }

  export type ShipmentTaskCreateOrConnectWithoutScansInput = {
    where: ShipmentTaskWhereUniqueInput
    create: XOR<ShipmentTaskCreateWithoutScansInput, ShipmentTaskUncheckedCreateWithoutScansInput>
  }

  export type ShipmentProductCreateWithoutScansInput = {
    id?: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
    shipment: ShipmentTaskCreateNestedOneWithoutProductsInput
    template: ProductTemplateCreateNestedOneWithoutProductsInput
  }

  export type ShipmentProductUncheckedCreateWithoutScansInput = {
    id?: string
    shipmentId: string
    templateId: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
  }

  export type ShipmentProductCreateOrConnectWithoutScansInput = {
    where: ShipmentProductWhereUniqueInput
    create: XOR<ShipmentProductCreateWithoutScansInput, ShipmentProductUncheckedCreateWithoutScansInput>
  }

  export type CodesCreateWithoutScansInput = {
    id?: string
    code: string
    gtin: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    report: ReportsCreateNestedOneWithoutCodesInput
  }

  export type CodesUncheckedCreateWithoutScansInput = {
    id?: string
    code: string
    gtin: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
    reportId: string
  }

  export type CodesCreateOrConnectWithoutScansInput = {
    where: CodesWhereUniqueInput
    create: XOR<CodesCreateWithoutScansInput, CodesUncheckedCreateWithoutScansInput>
  }

  export type ShipmentTaskUpsertWithoutScansInput = {
    update: XOR<ShipmentTaskUpdateWithoutScansInput, ShipmentTaskUncheckedUpdateWithoutScansInput>
    create: XOR<ShipmentTaskCreateWithoutScansInput, ShipmentTaskUncheckedCreateWithoutScansInput>
    where?: ShipmentTaskWhereInput
  }

  export type ShipmentTaskUpdateToOneWithWhereWithoutScansInput = {
    where?: ShipmentTaskWhereInput
    data: XOR<ShipmentTaskUpdateWithoutScansInput, ShipmentTaskUncheckedUpdateWithoutScansInput>
  }

  export type ShipmentTaskUpdateWithoutScansInput = {
    id?: StringFieldUpdateOperationsInput | string
    group?: StringFieldUpdateOperationsInput | string
    shippingDoc?: StringFieldUpdateOperationsInput | string
    nomerTn?: NullableStringFieldUpdateOperationsInput | string | null
    country?: StringFieldUpdateOperationsInput | string
    agent?: IntFieldUpdateOperationsInput | number
    contract?: NullableStringFieldUpdateOperationsInput | string | null
    currency?: EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency
    operationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    plannedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusCollect?: EnumCollectStatusFieldUpdateOperationsInput | $Enums.CollectStatus
    statusShip?: EnumShipStatusFieldUpdateOperationsInput | $Enums.ShipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ShipmentProductUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentTaskUncheckedUpdateWithoutScansInput = {
    id?: StringFieldUpdateOperationsInput | string
    group?: StringFieldUpdateOperationsInput | string
    shippingDoc?: StringFieldUpdateOperationsInput | string
    nomerTn?: NullableStringFieldUpdateOperationsInput | string | null
    country?: StringFieldUpdateOperationsInput | string
    agent?: IntFieldUpdateOperationsInput | number
    contract?: NullableStringFieldUpdateOperationsInput | string | null
    currency?: EnumCurrencyFieldUpdateOperationsInput | $Enums.Currency
    operationDate?: DateTimeFieldUpdateOperationsInput | Date | string
    plannedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    statusCollect?: EnumCollectStatusFieldUpdateOperationsInput | $Enums.CollectStatus
    statusShip?: EnumShipStatusFieldUpdateOperationsInput | $Enums.ShipStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: ShipmentProductUncheckedUpdateManyWithoutShipmentNestedInput
  }

  export type ShipmentProductUpsertWithoutScansInput = {
    update: XOR<ShipmentProductUpdateWithoutScansInput, ShipmentProductUncheckedUpdateWithoutScansInput>
    create: XOR<ShipmentProductCreateWithoutScansInput, ShipmentProductUncheckedCreateWithoutScansInput>
    where?: ShipmentProductWhereInput
  }

  export type ShipmentProductUpdateToOneWithWhereWithoutScansInput = {
    where?: ShipmentProductWhereInput
    data: XOR<ShipmentProductUpdateWithoutScansInput, ShipmentProductUncheckedUpdateWithoutScansInput>
  }

  export type ShipmentProductUpdateWithoutScansInput = {
    id?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
    shipment?: ShipmentTaskUpdateOneRequiredWithoutProductsNestedInput
    template?: ProductTemplateUpdateOneRequiredWithoutProductsNestedInput
  }

  export type ShipmentProductUncheckedUpdateWithoutScansInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentId?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
  }

  export type CodesUpsertWithoutScansInput = {
    update: XOR<CodesUpdateWithoutScansInput, CodesUncheckedUpdateWithoutScansInput>
    create: XOR<CodesCreateWithoutScansInput, CodesUncheckedCreateWithoutScansInput>
    where?: CodesWhereInput
  }

  export type CodesUpdateToOneWithWhereWithoutScansInput = {
    where?: CodesWhereInput
    data: XOR<CodesUpdateWithoutScansInput, CodesUncheckedUpdateWithoutScansInput>
  }

  export type CodesUpdateWithoutScansInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    report?: ReportsUpdateOneRequiredWithoutCodesNestedInput
  }

  export type CodesUncheckedUpdateWithoutScansInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    reportId?: StringFieldUpdateOperationsInput | string
  }

  export type CodesCreateManyReportInput = {
    id?: string
    code: string
    gtin: string
    boxNumber?: number | null
    boxLabel?: string | null
    palletNumber?: number | null
    palletLabel?: string | null
    status?: $Enums.CodeStatus
  }

  export type CodesUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    scans?: ShipmentScanUpdateManyWithoutCodeNestedInput
  }

  export type CodesUncheckedUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
    scans?: ShipmentScanUncheckedUpdateManyWithoutCodeNestedInput
  }

  export type CodesUncheckedUpdateManyWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    gtin?: StringFieldUpdateOperationsInput | string
    boxNumber?: NullableIntFieldUpdateOperationsInput | number | null
    boxLabel?: NullableStringFieldUpdateOperationsInput | string | null
    palletNumber?: NullableIntFieldUpdateOperationsInput | number | null
    palletLabel?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumCodeStatusFieldUpdateOperationsInput | $Enums.CodeStatus
  }

  export type ShipmentScanCreateManyCodeInput = {
    id?: string
    shipmentTaskId: string
    shipmentProductId: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
  }

  export type ShipmentScanUpdateWithoutCodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    shipmentTask?: ShipmentTaskUpdateOneRequiredWithoutScansNestedInput
    shipmentProduct?: ShipmentProductUpdateOneRequiredWithoutScansNestedInput
  }

  export type ShipmentScanUncheckedUpdateWithoutCodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentTaskId?: StringFieldUpdateOperationsInput | string
    shipmentProductId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ShipmentScanUncheckedUpdateManyWithoutCodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentTaskId?: StringFieldUpdateOperationsInput | string
    shipmentProductId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CertificateCreateManyTemplateInput = {
    id?: string
    type: string
    number: string
    certificateDate: Date | string
  }

  export type ShipmentProductCreateManyTemplateInput = {
    id?: string
    shipmentId: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
  }

  export type CertificateUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    number?: StringFieldUpdateOperationsInput | string
    certificateDate?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CertificateUncheckedUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    number?: StringFieldUpdateOperationsInput | string
    certificateDate?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CertificateUncheckedUpdateManyWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    number?: StringFieldUpdateOperationsInput | string
    certificateDate?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShipmentProductUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
    shipment?: ShipmentTaskUpdateOneRequiredWithoutProductsNestedInput
    scans?: ShipmentScanUpdateManyWithoutShipmentProductNestedInput
  }

  export type ShipmentProductUncheckedUpdateWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentId?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
    scans?: ShipmentScanUncheckedUpdateManyWithoutShipmentProductNestedInput
  }

  export type ShipmentProductUncheckedUpdateManyWithoutTemplateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentId?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
  }

  export type ShipmentProductCreateManyShipmentInput = {
    id?: string
    templateId: string
    cost: number
    tax: number
    currency: string
    plannedQty: number
  }

  export type ShipmentScanCreateManyShipmentTaskInput = {
    id?: string
    shipmentProductId: string
    codeId: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
  }

  export type ShipmentProductUpdateWithoutShipmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
    template?: ProductTemplateUpdateOneRequiredWithoutProductsNestedInput
    scans?: ShipmentScanUpdateManyWithoutShipmentProductNestedInput
  }

  export type ShipmentProductUncheckedUpdateWithoutShipmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
    scans?: ShipmentScanUncheckedUpdateManyWithoutShipmentProductNestedInput
  }

  export type ShipmentProductUncheckedUpdateManyWithoutShipmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    templateId?: StringFieldUpdateOperationsInput | string
    cost?: FloatFieldUpdateOperationsInput | number
    tax?: FloatFieldUpdateOperationsInput | number
    currency?: StringFieldUpdateOperationsInput | string
    plannedQty?: IntFieldUpdateOperationsInput | number
  }

  export type ShipmentScanUpdateWithoutShipmentTaskInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    shipmentProduct?: ShipmentProductUpdateOneRequiredWithoutScansNestedInput
    code?: CodesUpdateOneRequiredWithoutScansNestedInput
  }

  export type ShipmentScanUncheckedUpdateWithoutShipmentTaskInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentProductId?: StringFieldUpdateOperationsInput | string
    codeId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ShipmentScanUncheckedUpdateManyWithoutShipmentTaskInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentProductId?: StringFieldUpdateOperationsInput | string
    codeId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ShipmentScanCreateManyShipmentProductInput = {
    id?: string
    shipmentTaskId: string
    codeId: string
    createdAt?: Date | string
    deletedAt?: Date | string | null
  }

  export type ShipmentScanUpdateWithoutShipmentProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    shipmentTask?: ShipmentTaskUpdateOneRequiredWithoutScansNestedInput
    code?: CodesUpdateOneRequiredWithoutScansNestedInput
  }

  export type ShipmentScanUncheckedUpdateWithoutShipmentProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentTaskId?: StringFieldUpdateOperationsInput | string
    codeId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ShipmentScanUncheckedUpdateManyWithoutShipmentProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    shipmentTaskId?: StringFieldUpdateOperationsInput | string
    codeId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}