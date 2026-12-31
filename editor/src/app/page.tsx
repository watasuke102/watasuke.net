// watasuke.net
// CopyRight (c) 2021-2026 watasuke
//
// Email  : <watasuke102@gmail.com>
// Twitter: @watasuke1024
// This software is released under the MIT or MIT SUSHI-WARE License.
import {css} from './index.css';
import {ClientError, GraphQLClient} from 'graphql-request';
import React from 'react';
import Link from 'next/link';
import {getSdk} from '@utils/graphql';
import {NewArticle} from './_components/NewArticle/NewArticle';
import {ArticlesTable} from './_components/ArticlesTable/ArticlesTable';
import {MonthliesTable} from './_components/MonthliesTable/MonthliesTable';
import {NewMonthly} from './_components/NewMonthly/NewMonthly';

export const revalidate = 0;

export default async function Top() {
  const sdk = getSdk(new GraphQLClient('http://127.0.0.1:10212/graphql'));
  let data;
  try {
    data = await sdk.indexPage();
  } catch (err) {
    const error = err as ClientError;
    return (
      <>
        {error.response?.errors?.map((e, i) => (
          <p key={i}>
            {e.message} <br />
            {e.extensions.toString()}
          </p>
        ))}
      </>
    );
  }

  const now = new Date();
  const next = {year: now.getFullYear(), month: now.getMonth() + 1};
  if (data.allMonthlies.length > 0) {
    let latest = data.allMonthlies[0];
    for (const e of data.allMonthlies) {
      if (e.year * 12 + e.month > latest.year * 12 + latest.month) {
        latest = e;
      }
    }
    if (latest.month === 12) {
      next.year = latest.year + 1;
      next.month = 1;
    } else {
      next.year = latest.year;
      next.month = latest.month + 1;
    }
  }

  return (
    <div className={css.container}>
      <h2 className={css.heading}>Sitedata</h2>
      <Link href='/editor/profile'>Edit profile</Link>
      <hr />
      <h2 className={css.heading}>Monthly</h2>
      <NewMonthly default_year={next.year} default_month={next.month} />
      <MonthliesTable monthlies={data.allMonthlies} />
      <h2 className={css.heading}>Article</h2>
      <NewArticle />
      <ArticlesTable articles={data.allArticles.filter(e => !e.isPublished)} />
      <h3>Published</h3>
      <ArticlesTable articles={data.allArticles.filter(e => e.isPublished)} />
    </div>
  );
}
