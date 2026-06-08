import {
  type Collection,
  type Db,
  type Document,
  MongoClient,
  type MongoClientOptions,
} from "mongodb";

export type { Document as MongoDocument };

export type MongoDatabaseConfig = {
  uri: string;
  databaseName: string;
  clientOptions?: MongoClientOptions;
};

/**
 * Small lifecycle wrapper around the MongoDB driver.
 *
 * Runtime apps provide configuration and decide when to connect or close; this
 * library owns only low-level client construction and collection access.
 */
export class MongoDatabase {
  private readonly client: MongoClient;
  private database: Db | null = null;

  constructor(private readonly config: MongoDatabaseConfig) {
    this.client = new MongoClient(config.uri, config.clientOptions);
  }

  async connect(): Promise<void> {
    await this.client.connect();
    this.database = this.client.db(this.config.databaseName);
  }

  collection<TSchema extends Document>(name: string): Collection<TSchema> {
    if (!this.database) {
      throw new Error(
        "MongoDatabase must be connected before accessing collections",
      );
    }

    return this.database.collection<TSchema>(name);
  }

  async close(): Promise<void> {
    await this.client.close();
    this.database = null;
  }
}
