function e(e, t, n, o, r, i, _) {
    try {
        var a = e[i](_), l = a.value;
    } catch (e) {
        n(e);
        return;
    }
    a.done ? t(l) : Promise.resolve(l).then(o, r);
}
function t(t) {
    return function() {
        var n = this, o = arguments;
        return new Promise(function(r, i) {
            var _ = t.apply(n, o);
            function a(t) {
                e(_, r, i, a, l, "next", t);
            }
            function l(t) {
                e(_, r, i, a, l, "throw", t);
            }
            a(void 0);
        });
    };
}
function n(e) {
    for(var t = 1; t < arguments.length; t++){
        var n = null != arguments[t] ? arguments[t] : {}, o = Object.keys(n);
        "function" == typeof Object.getOwnPropertySymbols && (o = o.concat(Object.getOwnPropertySymbols(n).filter(function(e) {
            return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }))), o.forEach(function(t) {
            var o;
            o = n[t], t in e ? Object.defineProperty(e, t, {
                value: o,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = o;
        });
    }
    return e;
}
function o(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
        }
        return t;
    })(Object(t)).forEach(function(n) {
        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
    }), e;
}
WidgetMetadata = {
    id: 'v7777-x',
    title: 'X 关注视频',
    description: '在 Rex 里看 X：关注的人最新发布的视频、点进关注的人看他全部视频、我点赞过的视频。需要在设置里填自己的 X Cookie（Mac Chrome 登录 x.com，Network 里复制整行 Cookie，需含 auth_token、ct0、twid），只存在设备本地。',
    author: 'v7777',
    site: 'https://x.com',
    version: "0.1.1",
    requiredVersion: '0.0.7',
    contentType: 'video',
    iconurl: 'https://abs.twimg.com/favicons/twitter.3.ico',
    detailCacheDuration: 60,
    globalParams: [
        {
            name: 'cookie',
            title: 'X Cookie',
            type: 'input',
            description: 'Mac Chrome 登录 x.com 后，开发者工具 Network 里点任意 x.com 请求，复制 Request Headers 里的整行 Cookie 粘贴到这里（需包含 auth_token、ct0、twid）',
            value: ''
        }
    ],
    modules: [
        {
            id: 'loadLatest',
            title: '最新视频',
            subtitle: '关注的人最新发布的视频',
            functionName: 'loadLatest',
            cacheDuration: 300,
            params: [
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'loadFollowing',
            title: '关注的人',
            subtitle: '点进某个人看他的全部视频',
            functionName: 'loadFollowing',
            cacheDuration: 1800,
            params: [
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'loadLikes',
            title: '我喜欢的',
            subtitle: '我点赞过的视频',
            functionName: 'loadLikes',
            cacheDuration: 600,
            params: [
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'loadGenreList',
            title: '某人的全部视频',
            functionName: 'loadGenreList',
            cacheDuration: 600,
            params: [
                {
                    name: 'genreId',
                    title: '用户 ID',
                    type: 'input',
                    description: '客户端从关注的人列表注入'
                },
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'loadDetail',
            title: '帖子详情',
            functionName: 'loadDetail',
            cacheDuration: 0,
            params: []
        },
        {
            id: 'loadResource',
            title: '播放资源',
            functionName: 'loadResource',
            cacheDuration: 0,
            params: []
        }
    ]
};
let r = '[x-rex]', i = {
    HomeLatestTimeline: {
        queryId: "OU8f68yfaJlbpTNIeZc33Q",
        features: {
            rweb_video_screen_enabled: !1,
            rweb_cashtags_enabled: !0,
            profile_label_improvements_pcf_label_in_post_enabled: !0,
            responsive_web_profile_redirect_enabled: !0,
            rweb_tipjar_consumption_enabled: !1,
            verified_phone_label_enabled: !1,
            creator_subscriptions_tweet_preview_api_enabled: !0,
            responsive_web_graphql_timeline_navigation_enabled: !0,
            premium_content_api_read_enabled: !1,
            communities_web_enable_tweet_community_results_fetch: !0,
            c9s_tweet_anatomy_moderator_badge_enabled: !0,
            responsive_web_grok_analyze_button_fetch_trends_enabled: !1,
            responsive_web_grok_analyze_post_followups_enabled: !0,
            rweb_cashtags_composer_attachment_enabled: !0,
            responsive_web_jetfuel_frame: !0,
            rweb_sports_post_context_enabled: !0,
            x_elections_post_context_enabled: !0,
            responsive_web_grok_share_attachment_enabled: !0,
            responsive_web_grok_annotations_enabled: !0,
            articles_preview_enabled: !0,
            responsive_web_edit_tweet_api_enabled: !0,
            rweb_conversational_replies_downvote_enabled: !1,
            graphql_is_translatable_rweb_tweet_is_translatable_enabled: !0,
            view_counts_everywhere_api_enabled: !0,
            longform_notetweets_consumption_enabled: !0,
            responsive_web_twitter_article_tweet_consumption_enabled: !0,
            content_disclosure_indicator_enabled: !0,
            content_disclosure_ai_generated_indicator_enabled: !0,
            responsive_web_grok_show_grok_translated_post: !0,
            responsive_web_grok_analysis_button_from_backend: !0,
            post_ctas_fetch_enabled: !0,
            freedom_of_speech_not_reach_fetch_enabled: !0,
            standardized_nudges_misinfo: !0,
            tweet_with_visibility_results_prefer_gql_limited_actions_policy_enabled: !0,
            longform_notetweets_rich_text_read_enabled: !0,
            longform_notetweets_inline_media_enabled: !1,
            responsive_web_nested_quote_preview_enabled: !0,
            responsive_web_grok_image_annotation_enabled: !0,
            responsive_web_grok_imagine_annotation_enabled: !0,
            responsive_web_made_on_x_label_enabled: !1,
            responsive_web_grok_community_note_auto_translation_is_enabled: !0,
            responsive_web_enhance_cards_enabled: !1
        },
        fieldToggles: {
            withPayments: !1
        }
    },
    UserVideoTimeline: {
        queryId: "1UmMb8X-BFHS98GG6DyRsQ",
        features: {
            rweb_video_screen_enabled: !1,
            rweb_cashtags_enabled: !0,
            profile_label_improvements_pcf_label_in_post_enabled: !0,
            responsive_web_profile_redirect_enabled: !0,
            rweb_tipjar_consumption_enabled: !1,
            verified_phone_label_enabled: !1,
            creator_subscriptions_tweet_preview_api_enabled: !0,
            responsive_web_graphql_timeline_navigation_enabled: !0,
            premium_content_api_read_enabled: !1,
            communities_web_enable_tweet_community_results_fetch: !0,
            c9s_tweet_anatomy_moderator_badge_enabled: !0,
            responsive_web_grok_analyze_button_fetch_trends_enabled: !1,
            responsive_web_grok_analyze_post_followups_enabled: !0,
            rweb_cashtags_composer_attachment_enabled: !0,
            responsive_web_jetfuel_frame: !0,
            rweb_sports_post_context_enabled: !0,
            x_elections_post_context_enabled: !0,
            responsive_web_grok_share_attachment_enabled: !0,
            responsive_web_grok_annotations_enabled: !0,
            articles_preview_enabled: !0,
            responsive_web_edit_tweet_api_enabled: !0,
            rweb_conversational_replies_downvote_enabled: !1,
            graphql_is_translatable_rweb_tweet_is_translatable_enabled: !0,
            view_counts_everywhere_api_enabled: !0,
            longform_notetweets_consumption_enabled: !0,
            responsive_web_twitter_article_tweet_consumption_enabled: !0,
            content_disclosure_indicator_enabled: !0,
            content_disclosure_ai_generated_indicator_enabled: !0,
            responsive_web_grok_show_grok_translated_post: !0,
            responsive_web_grok_analysis_button_from_backend: !0,
            post_ctas_fetch_enabled: !0,
            freedom_of_speech_not_reach_fetch_enabled: !0,
            standardized_nudges_misinfo: !0,
            tweet_with_visibility_results_prefer_gql_limited_actions_policy_enabled: !0,
            longform_notetweets_rich_text_read_enabled: !0,
            longform_notetweets_inline_media_enabled: !1,
            responsive_web_nested_quote_preview_enabled: !0,
            responsive_web_grok_image_annotation_enabled: !0,
            responsive_web_grok_imagine_annotation_enabled: !0,
            responsive_web_made_on_x_label_enabled: !1,
            responsive_web_grok_community_note_auto_translation_is_enabled: !0,
            responsive_web_enhance_cards_enabled: !1
        },
        fieldToggles: {
            withPayments: !1,
            withArticlePlainText: !1
        }
    },
    Likes: {
        queryId: "ZjyvI1V9gajq5eclHCObzA",
        features: {
            rweb_video_screen_enabled: !1,
            rweb_cashtags_enabled: !0,
            profile_label_improvements_pcf_label_in_post_enabled: !0,
            responsive_web_profile_redirect_enabled: !0,
            rweb_tipjar_consumption_enabled: !1,
            verified_phone_label_enabled: !1,
            creator_subscriptions_tweet_preview_api_enabled: !0,
            responsive_web_graphql_timeline_navigation_enabled: !0,
            premium_content_api_read_enabled: !1,
            communities_web_enable_tweet_community_results_fetch: !0,
            c9s_tweet_anatomy_moderator_badge_enabled: !0,
            responsive_web_grok_analyze_button_fetch_trends_enabled: !1,
            responsive_web_grok_analyze_post_followups_enabled: !0,
            rweb_cashtags_composer_attachment_enabled: !0,
            responsive_web_jetfuel_frame: !0,
            rweb_sports_post_context_enabled: !0,
            x_elections_post_context_enabled: !0,
            responsive_web_grok_share_attachment_enabled: !0,
            responsive_web_grok_annotations_enabled: !0,
            articles_preview_enabled: !0,
            responsive_web_edit_tweet_api_enabled: !0,
            rweb_conversational_replies_downvote_enabled: !1,
            graphql_is_translatable_rweb_tweet_is_translatable_enabled: !0,
            view_counts_everywhere_api_enabled: !0,
            longform_notetweets_consumption_enabled: !0,
            responsive_web_twitter_article_tweet_consumption_enabled: !0,
            content_disclosure_indicator_enabled: !0,
            content_disclosure_ai_generated_indicator_enabled: !0,
            responsive_web_grok_show_grok_translated_post: !0,
            responsive_web_grok_analysis_button_from_backend: !0,
            post_ctas_fetch_enabled: !0,
            freedom_of_speech_not_reach_fetch_enabled: !0,
            standardized_nudges_misinfo: !0,
            tweet_with_visibility_results_prefer_gql_limited_actions_policy_enabled: !0,
            longform_notetweets_rich_text_read_enabled: !0,
            longform_notetweets_inline_media_enabled: !1,
            responsive_web_nested_quote_preview_enabled: !0,
            responsive_web_grok_image_annotation_enabled: !0,
            responsive_web_grok_imagine_annotation_enabled: !0,
            responsive_web_made_on_x_label_enabled: !1,
            responsive_web_grok_community_note_auto_translation_is_enabled: !0,
            responsive_web_enhance_cards_enabled: !1
        },
        fieldToggles: {
            withPayments: !1,
            withArticlePlainText: !1
        }
    },
    Following: {
        queryId: "eDqlbOS46zda8jDT8dEQ_Q",
        features: {
            rweb_video_screen_enabled: !1,
            rweb_cashtags_enabled: !0,
            profile_label_improvements_pcf_label_in_post_enabled: !0,
            responsive_web_profile_redirect_enabled: !0,
            rweb_tipjar_consumption_enabled: !1,
            verified_phone_label_enabled: !1,
            creator_subscriptions_tweet_preview_api_enabled: !0,
            responsive_web_graphql_timeline_navigation_enabled: !0,
            premium_content_api_read_enabled: !1,
            communities_web_enable_tweet_community_results_fetch: !0,
            c9s_tweet_anatomy_moderator_badge_enabled: !0,
            responsive_web_grok_analyze_button_fetch_trends_enabled: !1,
            responsive_web_grok_analyze_post_followups_enabled: !0,
            rweb_cashtags_composer_attachment_enabled: !0,
            responsive_web_jetfuel_frame: !0,
            rweb_sports_post_context_enabled: !0,
            x_elections_post_context_enabled: !0,
            responsive_web_grok_share_attachment_enabled: !0,
            responsive_web_grok_annotations_enabled: !0,
            articles_preview_enabled: !0,
            responsive_web_edit_tweet_api_enabled: !0,
            rweb_conversational_replies_downvote_enabled: !1,
            graphql_is_translatable_rweb_tweet_is_translatable_enabled: !0,
            view_counts_everywhere_api_enabled: !0,
            longform_notetweets_consumption_enabled: !0,
            responsive_web_twitter_article_tweet_consumption_enabled: !0,
            content_disclosure_indicator_enabled: !0,
            content_disclosure_ai_generated_indicator_enabled: !0,
            responsive_web_grok_show_grok_translated_post: !0,
            responsive_web_grok_analysis_button_from_backend: !0,
            post_ctas_fetch_enabled: !0,
            freedom_of_speech_not_reach_fetch_enabled: !0,
            standardized_nudges_misinfo: !0,
            tweet_with_visibility_results_prefer_gql_limited_actions_policy_enabled: !0,
            longform_notetweets_rich_text_read_enabled: !0,
            longform_notetweets_inline_media_enabled: !1,
            responsive_web_nested_quote_preview_enabled: !0,
            responsive_web_grok_image_annotation_enabled: !0,
            responsive_web_grok_imagine_annotation_enabled: !0,
            responsive_web_made_on_x_label_enabled: !1,
            responsive_web_grok_community_note_auto_translation_is_enabled: !0,
            responsive_web_enhance_cards_enabled: !1
        }
    }
};
function _(e) {
    let t = String(e || '').trim();
    /^cookie:/i.test(t) && (t = t.replace(/^cookie:\s*/i, ''));
    let n = (e)=>{
        let n = RegExp('(?:^|;\\s*)' + e + '=([^;]+)').exec(t);
        return n ? n[1].trim() : '';
    }, o = decodeURIComponent(n('twid') || ''), r = /u=(\d+)/.exec(o);
    return {
        cookie: t,
        ct0: n('ct0'),
        userId: r ? r[1] : ''
    };
}
function a(e) {
    let t = '';
    try {
        t = String(Widget.storage.get('x:cookie') || '');
    } catch (e) {}
    if (e && 'string' == typeof e.cookie && e.cookie.trim()) {
        t = e.cookie.trim();
        try {
            Widget.storage.set('x:cookie', t);
        } catch (e) {}
    }
    return _(t);
}
function l(e, n, o) {
    return t(function*() {
        let t = i[e], r = 'https://x.com/i/api/graphql/' + t.queryId + '/' + e + '?variables=' + encodeURIComponent(JSON.stringify(n)) + '&features=' + encodeURIComponent(JSON.stringify(t.features));
        t.fieldToggles && (r += '&fieldToggles=' + encodeURIComponent(JSON.stringify(t.fieldToggles)));
        let _ = yield Widget.http.get(r, {
            headers: {
                Authorization: "Bearer AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA",
                Cookie: o.cookie,
                'x-csrf-token': o.ct0,
                'x-twitter-auth-type': 'OAuth2Session',
                'x-twitter-active-user': 'yes',
                'x-twitter-client-language': 'zh-cn',
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
                Referer: 'https://x.com/',
                Accept: '*/*'
            }
        }), a = 'number' == typeof (null == _ ? void 0 : _.statusCode) ? _.statusCode : 200;
        if (a >= 400) throw Error('HTTP ' + a + ' ' + e);
        let l = null == _ ? void 0 : _.data;
        return 'string' == typeof l ? JSON.parse(l) : l;
    })();
}
function s(e) {
    let t = [], n = '', o = new Set(), r = (e)=>{
        if (e && 'object' == typeof e) {
            if (Array.isArray(e)) return void e.forEach(r);
            if (Array.isArray(e.entries)) for (let r of e.entries){
                var i, _;
                let e = String((null == r ? void 0 : r.entryId) || '');
                e && !o.has(e) && (o.add(e), t.push(r)), (null == r || null == (i = r.content) ? void 0 : i.cursorType) === 'Bottom' && (null == r || null == (_ = r.content) ? void 0 : _.value) && (n = String(r.content.value));
            }
            for (let t of (e.entry && 'object' == typeof e.entry && r(e.entry), Object.keys(e)))'entries' !== t && r(e[t]);
        }
    };
    return r(e), {
        entries: t,
        cursor: n
    };
}
function d(e) {
    let t = parseInt(String((null == e ? void 0 : e.page) || '1'), 10);
    return Number.isFinite(t) && t > 0 ? t : 1;
}
function c(e, t) {
    if (t <= 1) return '';
    try {
        return String(Widget.storage.get('cursor:' + e + ':' + t) || '');
    } catch (e) {
        return '';
    }
}
function u(e, t, n) {
    if (n) try {
        Widget.storage.set('cursor:' + e + ':' + (t + 1), n);
    } catch (e) {}
}
function b(e, i, _, a, d) {
    return t(function*() {
        let t = c(a, d);
        if (d > 1 && !t) return [];
        t && (i.cursor = t);
        let b = yield l(e, i, _), { entries: p, cursor: w } = s(null == b ? void 0 : b.data);
        u(a, d, w);
        let g = [], m = new Set();
        for (let e of p){
            let t = function(e) {
                var t, n, o, r;
                let i = null == e ? void 0 : e.content, _ = (null == i || null == (n = i.itemContent) || null == (t = n.tweet_results) ? void 0 : t.result) || (null == i || null == (r = i.content) || null == (o = r.tweetResult) ? void 0 : o.result) || null;
                return _ && 'TweetWithVisibilityResults' === _.__typename && (_ = _.tweet), _ && _.legacy ? _ : null;
            }(e);
            if (!t) continue;
            let r = function(e) {
                var t, n, o, r, i, _, a, l, s;
                let d = e.legacy || {}, c = ((null == (t = d.extended_entities) ? void 0 : t.media) || (null == (n = d.entities) ? void 0 : n.media) || []).filter((e)=>'video' === e.type || 'animated_gif' === e.type);
                if (!c.length) return null;
                let u = (null == (r = e.core) || null == (o = r.user_results) ? void 0 : o.result) || {}, b = (null == (i = u.core) ? void 0 : i.name) || (null == (_ = u.legacy) ? void 0 : _.name) || '', p = (null == (a = u.core) ? void 0 : a.screen_name) || (null == (l = u.legacy) ? void 0 : l.screen_name) || '', w = String(d.full_text || '').replace(/https:\/\/t\.co\/\S+/g, '').trim(), g = [];
                for (let e of c){
                    let t = ((null == (s = e.video_info) ? void 0 : s.variants) || []).filter((e)=>'video/mp4' === e.content_type);
                    t.sort((e, t)=>(t.bitrate || 0) - (e.bitrate || 0)), t.length && g.push(t[0].url);
                }
                if (!g.length) return null;
                let m = '';
                try {
                    let e = new Date(d.created_at);
                    isNaN(e.getTime()) || (m = e.getFullYear() + '-' + String(e.getMonth() + 1).padStart(2, '0') + '-' + String(e.getDate()).padStart(2, '0'));
                } catch (e) {}
                return {
                    tweetId: String(e.rest_id || d.id_str || ''),
                    title: w.slice(0, 80) || b + ' 的视频',
                    cover: c[0].media_url_https || '',
                    author: b,
                    handle: p,
                    date: m,
                    urls: g,
                    text: w
                };
            }(t);
            !r || !r.tweetId || m.has(r.tweetId) || (m.add(r.tweetId), g.push(function(e) {
                try {
                    Widget.storage.set('tweet:' + e.tweetId, JSON.stringify(e));
                } catch (e) {}
                let t = [
                    e.author ? e.author + (e.handle ? ' @' + e.handle : '') : '',
                    e.date
                ].filter(Boolean);
                return o(n({
                    id: e.tweetId,
                    type: 'detail',
                    title: e.title,
                    link: 'x:' + e.tweetId
                }, e.cover ? {
                    posterPath: e.cover,
                    coverUrl: e.cover,
                    backdropPath: e.cover,
                    coverRatio: 1.78
                } : {}), {
                    mediaType: 'movie',
                    subtitle: t.join(' · ') || void 0
                });
            }(r)));
        }
        return console.log(r + ' ' + e + ' page' + d + ' entries=' + p.length + ' videos=' + g.length), g;
    })();
}
function p(e) {
    return !!e.cookie && !!e.ct0 || (console.log(r + ' 未填 Cookie'), !1);
}
function w(e) {
    try {
        let t = String(Widget.storage.get('tweet:' + e) || '');
        if (!t) return null;
        let n = JSON.parse(t);
        return n && Array.isArray(n.urls) && n.urls.length ? n : null;
    } catch (e) {
        return null;
    }
}
loadLatest = (e)=>t(function*() {
        let t = a(e || {});
        if (!p(t)) return [];
        let n = d(e);
        try {
            return yield b('HomeLatestTimeline', {
                count: 40,
                includePromotedContent: !1,
                requestContext: 'launch',
                seenTweetIds: [],
                enableRanking: !1
            }, t, 'latest', n);
        } catch (e) {
            return console.log(r + ' loadLatest 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadLikes = (e)=>t(function*() {
        let t = a(e || {});
        if (!p(t) || !t.userId) return console.log(r + ' Cookie 缺 twid，拿不到自己 ID'), [];
        let n = d(e);
        try {
            return yield b('Likes', {
                userId: t.userId,
                count: 40,
                includePromotedContent: !1,
                withClientEventToken: !1,
                withBirdwatchNotes: !1,
                withVoice: !0
            }, t, 'likes', n);
        } catch (e) {
            return console.log(r + ' loadLikes 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadFollowing = (e)=>t(function*() {
        let t = a(e || {});
        if (!p(t) || !t.userId) return console.log(r + ' Cookie 缺 twid，拿不到自己 ID'), [];
        let o = d(e), i = c('following', o);
        if (o > 1 && !i) return [];
        let _ = {
            userId: t.userId,
            count: 40,
            includePromotedContent: !1,
            withGrokTranslatedBio: !0
        };
        i && (_.cursor = i);
        try {
            let e = yield l('Following', _, t), { entries: i, cursor: a } = s(null == e ? void 0 : e.data);
            u('following', o, a);
            let d = [], c = new Set();
            for (let e of i){
                var b, w, g, m, v, f;
                let t = function(e) {
                    var t, n;
                    let o = null == e ? void 0 : e.content, r = (null == o || null == (n = o.itemContent) || null == (t = n.user_results) ? void 0 : t.result) || null;
                    return r && (r.legacy || r.core) ? r : null;
                }(e);
                if (!t) continue;
                let o = String(t.rest_id || '');
                if (!o || c.has(o)) continue;
                c.add(o);
                let r = (null == (b = t.core) ? void 0 : b.name) || (null == (w = t.legacy) ? void 0 : w.name) || o, i = (null == (g = t.core) ? void 0 : g.screen_name) || (null == (m = t.legacy) ? void 0 : m.screen_name) || '', _ = String((null == (v = t.avatar) ? void 0 : v.image_url) || (null == (f = t.legacy) ? void 0 : f.profile_image_url_https) || '').replace('_normal.', '_400x400.');
                d.push(n({
                    id: 'user:' + o,
                    type: 'detail',
                    mediaType: 'movie',
                    title: r,
                    link: 'user:' + o,
                    subtitle: i ? '@' + i : void 0
                }, _ ? {
                    posterPath: _,
                    coverUrl: _,
                    coverRatio: 1
                } : {}));
            }
            return console.log(r + ' Following page' + o + ' users=' + d.length), d;
        } catch (e) {
            return console.log(r + ' loadFollowing 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadGenreList = (e)=>t(function*() {
        let t = a(e || {});
        if (!p(t)) return [];
        let n = String((null == e ? void 0 : e.genreId) || '').trim(), o = /^user:(\d+)$/.exec(n) || /^(\d+)$/.exec(n);
        if (!o) return console.log(r + ' loadGenreList 未知 genreId: ' + n), [];
        let i = d(e);
        try {
            return yield b('UserVideoTimeline', {
                userId: o[1],
                count: 40,
                includePromotedContent: !1,
                withClientEventToken: !1,
                withBirdwatchNotes: !1,
                withVoice: !0
            }, t, 'user:' + o[1], i);
        } catch (e) {
            return console.log(r + ' loadGenreList 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadDetail = (e)=>t(function*() {
        let t = String(e || '').trim(), i = /^user:(\d+)$/.exec(t);
        if (i) {
            let e = function() {
                let e = '';
                try {
                    e = String(Widget.storage.get('x:cookie') || '');
                } catch (e) {}
                return _(e);
            }(), a = [];
            if (p(e)) try {
                a = yield b('UserVideoTimeline', {
                    userId: i[1],
                    count: 40,
                    includePromotedContent: !1,
                    withClientEventToken: !1,
                    withBirdwatchNotes: !1,
                    withVoice: !0
                }, e, 'user:' + i[1], 1);
            } catch (e) {
                console.log(r + ' loadDetail user 失败: ' + ((null == e ? void 0 : e.message) || e));
            }
            let l = a.map((e, t)=>o(n({}, e), {
                    season: 1,
                    episode: t + 1
                }));
            return n({
                id: 'user:' + i[1],
                type: 'detail',
                title: '他的全部视频',
                link: t,
                mediaType: 'tv',
                description: a.length ? '共 ' + a.length + ' 条（第一页），点任意一条播放' : '没拉到视频，可能是 Cookie 失效或该用户暂无视频'
            }, l.length ? {
                episodeItems: l,
                relatedItems: a
            } : {});
        }
        let a = /^x:(\d+)$/.exec(t);
        if (!a) return console.log(r + ' loadDetail 非本站 link，沉默: ' + t.slice(0, 60)), [];
        let l = w(a[1]);
        if (!l) return {
            id: a[1],
            type: 'detail',
            title: 'X 帖子 ' + a[1],
            link: t,
            mediaType: 'movie',
            description: '帖子信息不在本地缓存里了，回列表刷新一次再点进来。'
        };
        let s = l.urls.length > 1 ? l.urls.map((e, t)=>o(n({
                id: l.tweetId + ':' + t,
                type: 'detail',
                title: '视频 ' + (t + 1),
                link: 'x:' + l.tweetId + ':' + t
            }, l.cover ? {
                posterPath: l.cover,
                coverUrl: l.cover,
                backdropPath: l.cover,
                coverRatio: 1.78
            } : {}), {
                mediaType: 'movie',
                season: 1,
                episode: t + 1
            })) : [];
        return n(o(n({
            id: l.tweetId,
            type: 'detail',
            title: l.title,
            link: 'x:' + l.tweetId
        }, l.cover ? {
            posterPath: l.cover,
            coverUrl: l.cover,
            backdropPath: l.cover,
            coverRatio: 1.78
        } : {}), {
            mediaType: s.length > 1 ? 'tv' : 'movie',
            description: [
                l.text,
                l.author ? '— ' + l.author + (l.handle ? ' @' + l.handle : '') : '',
                l.date
            ].filter(Boolean).join('\n') || void 0
        }), s.length ? {
            episodeItems: s
        } : {});
    })(), loadResource = (e)=>t(function*() {
        let t = String((null == e ? void 0 : e.link) || ''), n = String((null == e ? void 0 : e.id) || ''), o = /^x:(\d+)(?::(\d+))?$/.exec(t.trim()) || /^x:(\d+)(?::(\d+))?$/.exec(n.trim());
        if (o || (o = /^(\d+):(\d+)$/.exec(n.trim())), !o) return console.log(r + ' loadResource 非本站 id/link，沉默: ' + (t || n).slice(0, 60)), [];
        let i = w(o[1]);
        if (!i) return console.log(r + ' loadResource 无缓存 ' + o[1]), [];
        let _ = o[2] ? parseInt(o[2], 10) : 0, a = i.urls[_] || i.urls[0];
        return a ? [
            {
                name: 'X 直链',
                description: '最高码率 MP4',
                url: a
            }
        ] : [];
    })();
