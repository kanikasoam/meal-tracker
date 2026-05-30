import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  real,
  date,
  timestamp,
  index,
} from 'drizzle-orm/pg-core';

export const mealTypeEnum = pgEnum('meal_type', [
  'breakfast',
  'lunch',
  'dinner',
  'snack',
]);

export const foodCatalog = pgTable(
  'food_catalog',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull(),
    name: text('name').notNull(),
    caloriesPerServing: integer('calories_per_serving'),
    proteinPerServing: real('protein_per_serving'),
    carbsPerServing: real('carbs_per_serving'),
    fatPerServing: real('fat_per_serving'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    index('food_catalog_user_id_idx').on(t.userId),
    index('food_catalog_user_id_name_idx').on(t.userId, t.name),
  ],
);

export const meals = pgTable(
  'meals',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull(),
    date: date('date').notNull(),
    mealType: mealTypeEnum('meal_type').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    index('meals_user_id_idx').on(t.userId),
    index('meals_user_id_date_idx').on(t.userId, t.date),
    index('meals_user_id_date_meal_type_idx').on(t.userId, t.date, t.mealType),
  ],
);

export const mealFoodItems = pgTable(
  'meal_food_items',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    mealId: uuid('meal_id')
      .notNull()
      .references(() => meals.id, { onDelete: 'cascade' }),
    catalogId: uuid('catalog_id').references(() => foodCatalog.id, {
      onDelete: 'set null',
    }),
    name: text('name').notNull(),
    calories: integer('calories'),
    protein: real('protein'),
    carbs: real('carbs'),
    fat: real('fat'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    index('meal_food_items_meal_id_idx').on(t.mealId),
    index('meal_food_items_catalog_id_idx').on(t.catalogId),
  ],
);

export type FoodCatalog = typeof foodCatalog.$inferSelect;
export type NewFoodCatalog = typeof foodCatalog.$inferInsert;

export type Meal = typeof meals.$inferSelect;
export type NewMeal = typeof meals.$inferInsert;

export type MealFoodItem = typeof mealFoodItems.$inferSelect;
export type NewMealFoodItem = typeof mealFoodItems.$inferInsert;

export type MealType = (typeof mealTypeEnum.enumValues)[number];
