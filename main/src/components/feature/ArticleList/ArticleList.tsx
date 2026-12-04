// watasuke.net
// CopyRight (c) 2021-2026 watasuke
//
// Email  : <watasuke102@gmail.com>
// Twitter: @watasuke1024
// This software is released under the MIT or MIT SUSHI-WARE License.
import * as css from './ArticleList.css';
import {initialized_a} from '@utils/initialized_a.css';
import React from 'react';
import Link from 'next/link';
import {classnames as cs} from '@watasuke.net/common/style/classnames';
import {AllArticlesQuery} from '@utils/graphql';

interface Props {
  list: AllArticlesQuery['allPublicArticles'];
}
export function ArticleList(props: Props) {
  return (
    <div className={css.container}>
      <section className={css.list} aria-label='記事一覧'>
        {props.list.map(article => (
          <Link
            href={'/blog/article/' + article.slug}
            className={cs(initialized_a, css.card_link)}
            key={article.slug}
            aria-label={article.title}
          >
            <h2 className={css.card_title}>{article.title}</h2>
            <span className={css.card_date}>
              {article.publishedAt.slice(0, 10)}
            </span>
            <span className={css.card_tag_container}>
              {
                // <TagContainer> uses <section>, <Link>, etc. which cannot be used in <Link> (Card's tag)
                article.tags.map(tag => {
                  return (
                    <span key={tag.slug} className={css.card_tag}>
                      {tag.name}
                    </span>
                  );
                })
              }
            </span>
            <p className={css.card_description}>{article.tldr}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
