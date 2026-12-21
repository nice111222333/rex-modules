function e(e, t, n, o, r, i, l) {
    try {
        var a = e[i](l), _ = a.value;
    } catch (e) {
        n(e);
        return;
    }
    a.done ? t(_) : Promise.resolve(_).then(o, r);
}
function t(t) {
    return function() {
        var n = this, o = arguments;
        return new Promise(function(r, i) {
            var l = t.apply(n, o);
            function a(t) {
                e(l, r, i, a, _, "next", t);
            }
            function _(t) {
                e(l, r, i, a, _, "throw", t);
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
    version: "0.2.1",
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
            title: '关注最新视频',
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
            id: 'loadNvpusaLatest',
            title: '女菩萨最新视频',
            subtitle: '女菩萨画廊博主的最新视频',
            functionName: 'loadNvpusaLatest',
            cacheDuration: 900,
            params: [
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'loadNvpusa',
            title: '女菩萨·X博主精选画廊',
            subtitle: '画廊蓝标认证博主，点进看他的全部视频',
            functionName: 'loadNvpusa',
            cacheDuration: 86400,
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
let r = '[x-rex]', i = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', l = {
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
function a(e) {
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
function _(e) {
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
    return a(t);
}
function s(e, n, o) {
    return t(function*() {
        let t = l[e], r = 'https://x.com/i/api/graphql/' + t.queryId + '/' + e + '?variables=' + encodeURIComponent(JSON.stringify(n)) + '&features=' + encodeURIComponent(JSON.stringify(t.features));
        t.fieldToggles && (r += '&fieldToggles=' + encodeURIComponent(JSON.stringify(t.fieldToggles)));
        let a = yield Widget.http.get(r, {
            headers: {
                Authorization: "Bearer AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA",
                Cookie: o.cookie,
                'x-csrf-token': o.ct0,
                'x-twitter-auth-type': 'OAuth2Session',
                'x-twitter-active-user': 'yes',
                'x-twitter-client-language': 'zh-cn',
                'User-Agent': i,
                Referer: 'https://x.com/',
                Accept: '*/*'
            }
        }), _ = 'number' == typeof (null == a ? void 0 : a.statusCode) ? a.statusCode : 200;
        if (_ >= 400) throw Error('HTTP ' + _ + ' ' + e);
        let s = null == a ? void 0 : a.data;
        return 'string' == typeof s ? JSON.parse(s) : s;
    })();
}
function d(e) {
    let t = [], n = '', o = new Set(), r = (e)=>{
        if (e && 'object' == typeof e) {
            if (Array.isArray(e)) return void e.forEach(r);
            if (Array.isArray(e.entries)) for (let r of e.entries){
                var i, l;
                let e = String((null == r ? void 0 : r.entryId) || '');
                e && !o.has(e) && (o.add(e), t.push(r)), (null == r || null == (i = r.content) ? void 0 : i.cursorType) === 'Bottom' && (null == r || null == (l = r.content) ? void 0 : l.value) && (n = String(r.content.value));
            }
            for (let t of (e.entry && 'object' == typeof e.entry && r(e.entry), Object.keys(e)))'entries' !== t && r(e[t]);
        }
    };
    return r(e), {
        entries: t,
        cursor: n
    };
}
function c(e) {
    var t, n, o, r;
    let i = null == e ? void 0 : e.content, l = (null == i || null == (n = i.itemContent) || null == (t = n.tweet_results) ? void 0 : t.result) || (null == i || null == (r = i.content) || null == (o = r.tweetResult) ? void 0 : o.result) || null;
    return l && 'TweetWithVisibilityResults' === l.__typename && (l = l.tweet), l && l.legacy ? l : null;
}
function u(e) {
    var t, n, o, r, i, l, a, _, s;
    let d = e.legacy || {}, c = ((null == (t = d.extended_entities) ? void 0 : t.media) || (null == (n = d.entities) ? void 0 : n.media) || []).filter((e)=>'video' === e.type || 'animated_gif' === e.type);
    if (!c.length) return null;
    let u = (null == (r = e.core) || null == (o = r.user_results) ? void 0 : o.result) || {}, p = (null == (i = u.core) ? void 0 : i.name) || (null == (l = u.legacy) ? void 0 : l.name) || '', b = (null == (a = u.core) ? void 0 : a.screen_name) || (null == (_ = u.legacy) ? void 0 : _.screen_name) || '', g = String(d.full_text || '').replace(/https:\/\/t\.co\/\S+/g, '').trim(), m = [];
    for (let e of c){
        let t = ((null == (s = e.video_info) ? void 0 : s.variants) || []).filter((e)=>'video/mp4' === e.content_type);
        t.sort((e, t)=>(t.bitrate || 0) - (e.bitrate || 0)), t.length && m.push(t[0].url);
    }
    if (!m.length) return null;
    let w = '';
    try {
        let e = new Date(d.created_at);
        isNaN(e.getTime()) || (w = e.getFullYear() + '-' + String(e.getMonth() + 1).padStart(2, '0') + '-' + String(e.getDate()).padStart(2, '0'));
    } catch (e) {}
    return {
        tweetId: String(e.rest_id || d.id_str || ''),
        title: g.slice(0, 80) || p + ' 的视频',
        cover: c[0].media_url_https || '',
        author: p,
        handle: b,
        date: w,
        urls: m,
        text: g
    };
}
function p(e) {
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
}
function b(e) {
    let t = parseInt(String((null == e ? void 0 : e.page) || '1'), 10);
    return Number.isFinite(t) && t > 0 ? t : 1;
}
function g(e, t) {
    if (t <= 1) return '';
    try {
        return String(Widget.storage.get('cursor:' + e + ':' + t) || '');
    } catch (e) {
        return '';
    }
}
function m(e, t, n) {
    if (n) try {
        Widget.storage.set('cursor:' + e + ':' + (t + 1), n);
    } catch (e) {}
}
function w(e, n, o, i, l) {
    return t(function*() {
        let t = g(i, l);
        if (l > 1 && !t) return [];
        t && (n.cursor = t);
        let a = yield s(e, n, o), { entries: _, cursor: b } = d(null == a ? void 0 : a.data);
        m(i, l, b);
        let w = [], v = new Set();
        for (let e of _){
            let t = c(e);
            if (!t) continue;
            let n = u(t);
            !n || !n.tweetId || v.has(n.tweetId) || (v.add(n.tweetId), w.push(p(n)));
        }
        return console.log(r + ' ' + e + ' page' + l + ' entries=' + _.length + ' videos=' + w.length), w;
    })();
}
function v(e) {
    return !!e.cookie && !!e.ct0 || (console.log(r + ' 未填 Cookie'), !1);
}
function f(e) {
    try {
        let t = String(Widget.storage.get('tweet:' + e) || '');
        if (!t) return null;
        let n = JSON.parse(t);
        return n && Array.isArray(n.urls) && n.urls.length ? n : null;
    } catch (e) {
        return null;
    }
}
function h() {
    return t(function*() {
        let e = yield Widget.http.get('https://img.boomboom.nyc.mn/data/archive.json', {
            headers: {
                'User-Agent': i,
                Accept: 'application/json'
            }
        }), t = 'number' == typeof (null == e ? void 0 : e.statusCode) ? e.statusCode : 200;
        if (t >= 400) throw Error('HTTP ' + t + ' archive');
        let n = 'string' == typeof (null == e ? void 0 : e.data) ? JSON.parse(e.data) : null == e ? void 0 : e.data, o = Array.isArray(n) ? n.filter((e)=>e && e.id && e.verified && !e.is_blocked && !e.is_suspended) : [];
        return o.sort((e, t)=>(t.total_clicks || 0) - (e.total_clicks || 0)), o;
    })();
}
loadLatest = (e)=>t(function*() {
        let t = _(e || {});
        if (!v(t)) return [];
        let n = b(e);
        try {
            return yield w('HomeLatestTimeline', {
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
        let t = _(e || {});
        if (!v(t) || !t.userId) return console.log(r + ' Cookie 缺 twid，拿不到自己 ID'), [];
        let n = b(e);
        try {
            return yield w('Likes', {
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
        let t = _(e || {});
        if (!v(t) || !t.userId) return console.log(r + ' Cookie 缺 twid，拿不到自己 ID'), [];
        let o = b(e), i = g('following', o);
        if (o > 1 && !i) return [];
        let l = {
            userId: t.userId,
            count: 40,
            includePromotedContent: !1,
            withGrokTranslatedBio: !0
        };
        i && (l.cursor = i);
        try {
            let e = yield s('Following', l, t), { entries: i, cursor: _ } = d(null == e ? void 0 : e.data);
            m('following', o, _);
            let b = [], g = new Set();
            for (let e of i){
                var a, c, u, p, w, f;
                let t = function(e) {
                    var t, n;
                    let o = null == e ? void 0 : e.content, r = (null == o || null == (n = o.itemContent) || null == (t = n.user_results) ? void 0 : t.result) || null;
                    return r && (r.legacy || r.core) ? r : null;
                }(e);
                if (!t) continue;
                let o = String(t.rest_id || '');
                if (!o || g.has(o)) continue;
                g.add(o);
                let r = (null == (a = t.core) ? void 0 : a.name) || (null == (c = t.legacy) ? void 0 : c.name) || o, i = (null == (u = t.core) ? void 0 : u.screen_name) || (null == (p = t.legacy) ? void 0 : p.screen_name) || '', l = String((null == (w = t.avatar) ? void 0 : w.image_url) || (null == (f = t.legacy) ? void 0 : f.profile_image_url_https) || '').replace('_normal.', '_400x400.');
                b.push(n({
                    id: 'user:' + o,
                    type: 'detail',
                    mediaType: 'movie',
                    title: r,
                    link: 'user:' + o,
                    subtitle: i ? '@' + i : void 0
                }, l ? {
                    posterPath: l,
                    coverUrl: l,
                    coverRatio: 1
                } : {}));
            }
            return console.log(r + ' Following page' + o + ' users=' + b.length), b;
        } catch (e) {
            return console.log(r + ' loadFollowing 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadGenreList = (e)=>t(function*() {
        let t = _(e || {});
        if (!v(t)) return [];
        let n = String((null == e ? void 0 : e.genreId) || '').trim(), o = /^user:(\d+)$/.exec(n) || /^(\d+)$/.exec(n);
        if (!o) return console.log(r + ' loadGenreList 未知 genreId: ' + n), [];
        let i = b(e);
        try {
            return yield w('UserVideoTimeline', {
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
    })(), loadNvpusa = (e)=>t(function*() {
        _(e || {});
        let t = b(e);
        try {
            let e = yield h(), o = e.slice((t - 1) * 40, 40 * t);
            return console.log(r + ' 女菩萨 page' + t + ' 共' + e.length + ' 本页' + o.length), o.map((e)=>{
                let t, o, r = (t = String(e.avatar_url || ''), (o = /key=([^&]+)/.exec(t)) ? "https://img.boomboom.nyc.mn/" + decodeURIComponent(o[1]) : t.startsWith('http') ? t : ''), i = e.followers_count ? e.followers_count >= 10000 ? (e.followers_count / 10000).toFixed(1) + '万粉丝' : e.followers_count + '粉丝' : '';
                return n({
                    id: 'user:' + e.id,
                    type: 'detail',
                    mediaType: 'movie',
                    title: e.name || e.screen_name,
                    link: 'user:' + e.id,
                    subtitle: [
                        '@' + e.screen_name,
                        i
                    ].filter(Boolean).join(' · ')
                }, r ? {
                    posterPath: r,
                    coverUrl: r,
                    coverRatio: 1
                } : {});
            });
        } catch (e) {
            return console.log(r + ' loadNvpusa 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadNvpusaLatest = (e)=>t(function*() {
        let t = _(e || {});
        if (!v(t)) return [];
        let n = b(e);
        try {
            let e = (yield h()).slice((n - 1) * 8, 8 * n), o = [];
            for (let n of e)try {
                let e = yield s('UserVideoTimeline', {
                    userId: String(n.id),
                    count: 10,
                    includePromotedContent: !1,
                    withClientEventToken: !1,
                    withBirdwatchNotes: !1,
                    withVoice: !0
                }, t), { entries: r } = d(null == e ? void 0 : e.data);
                for (let e of r){
                    let t = c(e);
                    if (!t) continue;
                    let n = u(t);
                    n && n.tweetId && o.push(n);
                }
            } catch (e) {
                console.log(r + ' 女菩萨最新 ' + n.screen_name + ' 失败: ' + ((null == e ? void 0 : e.message) || e));
            }
            let i = new Set(), l = o.filter((e)=>!i.has(e.tweetId) && i.add(e.tweetId));
            return l.sort((e, t)=>(t.date || '').localeCompare(e.date || '')), console.log(r + ' 女菩萨最新 page' + n + ' 博主' + e.length + ' 视频' + l.length), l.slice(0, 40).map(p);
        } catch (e) {
            return console.log(r + ' loadNvpusaLatest 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadDetail = (e)=>t(function*() {
        let t = String(e || '').trim(), i = /^user:(\d+)$/.exec(t);
        if (i) {
            let e = function() {
                let e = '';
                try {
                    e = String(Widget.storage.get('x:cookie') || '');
                } catch (e) {}
                return a(e);
            }(), l = [];
            if (v(e)) try {
                l = yield w('UserVideoTimeline', {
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
            let _ = l.map((e, t)=>o(n({}, e), {
                    season: 1,
                    episode: t + 1
                }));
            return n({
                id: 'user:' + i[1],
                type: 'detail',
                title: '他的全部视频',
                link: t,
                mediaType: 'tv',
                description: l.length ? '共 ' + l.length + ' 条（第一页），点任意一条播放' : '没拉到视频，可能是 Cookie 失效或该用户暂无视频'
            }, _.length ? {
                episodeItems: _,
                relatedItems: l
            } : {});
        }
        let l = /^x:(\d+)$/.exec(t);
        if (!l) return console.log(r + ' loadDetail 非本站 link，沉默: ' + t.slice(0, 60)), [];
        let _ = f(l[1]);
        if (!_) return {
            id: l[1],
            type: 'detail',
            title: 'X 帖子 ' + l[1],
            link: t,
            mediaType: 'movie',
            description: '帖子信息不在本地缓存里了，回列表刷新一次再点进来。'
        };
        let s = _.urls.length > 1 ? _.urls.map((e, t)=>o(n({
                id: _.tweetId + ':' + t,
                type: 'detail',
                title: '视频 ' + (t + 1),
                link: 'x:' + _.tweetId + ':' + t
            }, _.cover ? {
                posterPath: _.cover,
                coverUrl: _.cover,
                backdropPath: _.cover,
                coverRatio: 1.78
            } : {}), {
                mediaType: 'movie',
                season: 1,
                episode: t + 1
            })) : [];
        return n(o(n({
            id: _.tweetId,
            type: 'detail',
            title: _.title,
            link: 'x:' + _.tweetId
        }, _.cover ? {
            posterPath: _.cover,
            coverUrl: _.cover,
            backdropPath: _.cover,
            coverRatio: 1.78
        } : {}), {
            mediaType: s.length > 1 ? 'tv' : 'movie',
            description: [
                _.text,
                _.author ? '— ' + _.author + (_.handle ? ' @' + _.handle : '') : '',
                _.date
            ].filter(Boolean).join('\n') || void 0
        }), s.length ? {
            episodeItems: s
        } : {});
    })(), loadResource = (e)=>t(function*() {
        let t = String((null == e ? void 0 : e.link) || ''), n = String((null == e ? void 0 : e.id) || ''), o = /^x:(\d+)(?::(\d+))?$/.exec(t.trim()) || /^x:(\d+)(?::(\d+))?$/.exec(n.trim());
        if (o || (o = /^(\d+):(\d+)$/.exec(n.trim())), !o) return console.log(r + ' loadResource 非本站 id/link，沉默: ' + (t || n).slice(0, 60)), [];
        let i = f(o[1]);
        if (!i) return console.log(r + ' loadResource 无缓存 ' + o[1]), [];
        let l = o[2] ? parseInt(o[2], 10) : 0, a = i.urls[l] || i.urls[0];
        return a ? [
            {
                name: 'X 直链',
                description: '最高码率 MP4',
                url: a
            }
        ] : [];
    })();
