import { Migration } from '@mikro-orm/migrations';

export class Migration20250920185010 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "category" ("id" serial primary key, "name" varchar(255) not null, "type" varchar(255) not null default 'expense', "created_at" timestamptz not null default now());`);

    this.addSql(`create table "user" ("id" serial primary key, "email" varchar(255) not null, "password" varchar(255) not null, "currency_pref" varchar(255) not null default 'INR', "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now());`);
    this.addSql(`alter table "user" add constraint "user_email_unique" unique ("email");`);

    this.addSql(`create table "transaction" ("id" serial primary key, "amount" int not null, "date" timestamptz not null, "note" varchar(255) null, "user_id" int not null, "category_id" int not null);`);

    this.addSql(`alter table "transaction" add constraint "transaction_user_id_foreign" foreign key ("user_id") references "user" ("id") on update cascade;`);
    this.addSql(`alter table "transaction" add constraint "transaction_category_id_foreign" foreign key ("category_id") references "category" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "transaction" drop constraint "transaction_category_id_foreign";`);

    this.addSql(`alter table "transaction" drop constraint "transaction_user_id_foreign";`);

    this.addSql(`drop table if exists "category" cascade;`);

    this.addSql(`drop table if exists "user" cascade;`);

    this.addSql(`drop table if exists "transaction" cascade;`);
  }

}
