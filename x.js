function e(e, t, n, o, i, r, l) {
    try {
        var _ = e[r](l), a = _.value;
    } catch (e) {
        n(e);
        return;
    }
    _.done ? t(a) : Promise.resolve(a).then(o, i);
}
function t(t) {
    return function() {
        var n = this, o = arguments;
        return new Promise(function(i, r) {
            var l = t.apply(n, o);
            function _(t) {
                e(l, i, r, _, a, "next", t);
            }
            function a(t) {
                e(l, i, r, _, a, "throw", t);
            }
            _(void 0);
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
    version: "0.3.2",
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
            id: 'loadCarousel',
            title: '精选轮播',
            subtitle: '女菩萨最新视频热度最高8个',
            functionName: 'loadCarousel',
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
            subtitle: '点进某个人看她的全部视频',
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
            subtitle: '画廊蓝标认证博主，点进看她的全部视频',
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
let i = '[x-rex]', r = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', l = {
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
    },
    UserMedia: {
        queryId: "QWOimofaocjeRda7Tm5pNA",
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
            post_ctas_fetch_enabled: !1,
            freedom_of_speech_not_reach_fetch_enabled: !0,
            standardized_nudges_misinfo: !0,
            tweet_with_visibility_results_prefer_gql_limited_actions_policy_enabled: !0,
            longform_notetweets_rich_text_read_enabled: !0,
            longform_notetweets_inline_media_enabled: !1,
            responsive_web_nested_quote_preview_enabled: !0,
            responsive_web_grok_image_annotation_enabled: !0,
            responsive_web_grok_imagine_annotation_enabled: !0,
            responsive_web_grok_community_note_auto_translation_is_enabled: !0,
            responsive_web_enhance_cards_enabled: !1
        },
        fieldToggles: {
            withArticlePlainText: !1
        }
    }
};
function _(e) {
    let t = String(e || '').trim();
    /^cookie:/i.test(t) && (t = t.replace(/^cookie:\s*/i, ''));
    let n = (e)=>{
        let n = RegExp('(?:^|;\\s*)' + e + '=([^;]+)').exec(t);
        return n ? n[1].trim() : '';
    }, o = decodeURIComponent(n('twid') || ''), i = /u=(\d+)/.exec(o);
    return {
        cookie: t,
        ct0: n('ct0'),
        userId: i ? i[1] : ''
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
function s(e, n, o) {
    return t(function*() {
        let t = l[e], i = 'https://x.com/i/api/graphql/' + t.queryId + '/' + e + '?variables=' + encodeURIComponent(JSON.stringify(n)) + '&features=' + encodeURIComponent(JSON.stringify(t.features));
        t.fieldToggles && (i += '&fieldToggles=' + encodeURIComponent(JSON.stringify(t.fieldToggles)));
        let _ = yield Widget.http.get(i, {
            headers: {
                Authorization: "Bearer AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA",
                Cookie: o.cookie,
                'x-csrf-token': o.ct0,
                'x-twitter-auth-type': 'OAuth2Session',
                'x-twitter-active-user': 'yes',
                'x-twitter-client-language': 'zh-cn',
                'User-Agent': r,
                Referer: 'https://x.com/',
                Accept: '*/*'
            }
        }), a = 'number' == typeof (null == _ ? void 0 : _.statusCode) ? _.statusCode : 200;
        if (a >= 400) throw Error('HTTP ' + a + ' ' + e);
        let s = null == _ ? void 0 : _.data;
        return 'string' == typeof s ? JSON.parse(s) : s;
    })();
}
function d(e) {
    let t = [], n = '', o = new Set(), i = (e)=>{
        if (e && 'object' == typeof e) {
            if (Array.isArray(e)) return void e.forEach(i);
            if (Array.isArray(e.entries)) for (let i of e.entries){
                var r, l, _;
                let e = String((null == i ? void 0 : i.entryId) || '');
                e && !o.has(e) && (o.add(e), t.push(i)), (null == i || null == (r = i.content) ? void 0 : r.cursorType) === 'Bottom' && (null == i || null == (l = i.content) ? void 0 : l.value) && (n = String(i.content.value));
                let a = null == i || null == (_ = i.content) ? void 0 : _.items;
                if (Array.isArray(a)) for (let e of a){
                    let n = String((null == e ? void 0 : e.entryId) || '');
                    n && !o.has(n) && (o.add(n), t.push({
                        entryId: n,
                        content: (null == e ? void 0 : e.item) || e
                    }));
                }
            }
            for (let t of (e.entry && 'object' == typeof e.entry && i(e.entry), Object.keys(e)))'entries' !== t && i(e[t]);
        }
    };
    return i(e), {
        entries: t,
        cursor: n
    };
}
function c(e) {
    var t, n, o, i, r, l;
    let _ = null == e ? void 0 : e.content, a = (null == _ || null == (n = _.itemContent) || null == (t = n.tweet_results) ? void 0 : t.result) || (null == _ || null == (i = _.content) || null == (o = i.tweetResult) ? void 0 : o.result) || (null == _ || null == (l = _.itemContent) || null == (r = l.tweetResult) ? void 0 : r.result) || null;
    return a && 'TweetWithVisibilityResults' === a.__typename && (a = a.tweet), a && a.legacy ? a : null;
}
function u(e) {
    var t, n, o, i, r, l, _, a, s, d, c;
    let u = e.legacy || {}, b = ((null == (t = u.extended_entities) ? void 0 : t.media) || (null == (n = u.entities) ? void 0 : n.media) || []).filter((e)=>'video' === e.type || 'animated_gif' === e.type);
    if (!b.length) return null;
    let p = (null == (i = e.core) || null == (o = i.user_results) ? void 0 : o.result) || {}, w = (null == (r = p.core) ? void 0 : r.name) || (null == (l = p.legacy) ? void 0 : l.name) || '', m = (null == (_ = p.core) ? void 0 : _.screen_name) || (null == (a = p.legacy) ? void 0 : a.screen_name) || '', g = String(u.full_text || '').replace(/https:\/\/t\.co\/\S+/g, '').trim(), v = [], f = [];
    for (let e of b){
        let t = ((null == (c = e.video_info) ? void 0 : c.variants) || []).filter((e)=>'video/mp4' === e.content_type), n = (e)=>{
            let t = /(\d+)x(\d+)/.exec(String(e.url || '')), n = t ? parseInt(t[1], 10) * parseInt(t[2], 10) : 0;
            return 1000 * (e.bitrate || 0) + n;
        };
        if (t.sort((e, t)=>n(t) - n(e)), t.length && v.push(t[0].url), !f.length) for (let e of t){
            let t = /(\d+)x(\d+)/.exec(String(e.url || '')), n = t ? t[2] + 'p' : e.bitrate ? Math.round(e.bitrate / 1000) + 'kbps' : 'MP4';
            f.some((e)=>e.name === n) || f.push({
                name: n,
                url: e.url
            });
        }
    }
    if (!v.length) return null;
    let h = '';
    try {
        let e = new Date(u.created_at);
        isNaN(e.getTime()) || (h = e.getFullYear() + '-' + String(e.getMonth() + 1).padStart(2, '0') + '-' + String(e.getDate()).padStart(2, '0'));
    } catch (e) {}
    return {
        tweetId: String(e.rest_id || u.id_str || ''),
        title: g.slice(0, 80) || w + ' 的视频',
        cover: b[0].media_url_https || '',
        author: w,
        handle: m,
        date: h,
        urls: v,
        text: g,
        views: parseInt(String((null == (s = e.views) ? void 0 : s.count) || '0'), 10) || 0,
        favs: u.favorite_count || 0,
        heat: (parseInt(String((null == (d = e.views) ? void 0 : d.count) || '0'), 10) || 0) + 10 * (u.favorite_count || 0),
        lines: f
    };
}
function b(e) {
    try {
        Widget.storage.set('tweet:' + e.tweetId, JSON.stringify(e));
    } catch (e) {}
    let t = e.views ? e.views >= 10000 ? (e.views / 10000).toFixed(1) + '万播放' : e.views + '播放' : e.favs ? e.favs + '赞' : '', i = [
        e.author ? e.author + (e.handle ? ' @' + e.handle : '') : '',
        t,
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
        subtitle: i.join(' · ') || void 0
    });
}
function p(e) {
    let t = parseInt(String((null == e ? void 0 : e.page) || '1'), 10);
    return Number.isFinite(t) && t > 0 ? t : 1;
}
function w(e, t) {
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
function g(e, n, o, r, l, _) {
    return t(function*() {
        let t = w(r, l);
        if (l > 1 && !t) return [];
        t && (n.cursor = t);
        let a = yield s(e, n, o), { entries: p, cursor: g } = d(null == a ? void 0 : a.data);
        m(r, l, g);
        let v = [], f = new Set();
        for (let e of p){
            let t = c(e);
            if (!t) continue;
            let n = u(t);
            !n || !n.tweetId || f.has(n.tweetId) || (f.add(n.tweetId), v.push(n));
        }
        _ && v.sort((e, t)=>t.heat - e.heat);
        let h = v.map(b);
        return console.log(i + ' ' + e + ' page' + l + ' entries=' + p.length + ' videos=' + h.length), h;
    })();
}
function v(e) {
    return !!e.cookie && !!e.ct0 || (console.log(i + ' 未填 Cookie'), !1);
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
                'User-Agent': r,
                Accept: 'application/json'
            }
        }), t = 'number' == typeof (null == e ? void 0 : e.statusCode) ? e.statusCode : 200;
        if (t >= 400) throw Error('HTTP ' + t + ' archive');
        let n = 'string' == typeof (null == e ? void 0 : e.data) ? JSON.parse(e.data) : null == e ? void 0 : e.data, o = Array.isArray(n) ? n.filter((e)=>e && e.id && e.verified && !e.is_blocked && !e.is_suspended) : [];
        return o.sort((e, t)=>(t.followers_count || 0) - (e.followers_count || 0)), o;
    })();
}
loadLatest = (e)=>t(function*() {
        let t = a(e || {});
        if (!v(t)) return [];
        let n = p(e);
        try {
            return yield g('HomeLatestTimeline', {
                count: 40,
                includePromotedContent: !1,
                requestContext: 'launch',
                seenTweetIds: [],
                enableRanking: !1
            }, t, 'latest', n);
        } catch (e) {
            return console.log(i + ' loadLatest 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadLikes = (e)=>t(function*() {
        let t = a(e || {});
        if (!v(t) || !t.userId) return console.log(i + ' Cookie 缺 twid，拿不到自己 ID'), [];
        let n = p(e);
        try {
            return yield g('Likes', {
                userId: t.userId,
                count: 40,
                includePromotedContent: !1,
                withClientEventToken: !1,
                withBirdwatchNotes: !1,
                withVoice: !0
            }, t, 'likes', n, !0);
        } catch (e) {
            return console.log(i + ' loadLikes 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadFollowing = (e)=>t(function*() {
        let t = a(e || {});
        if (!v(t) || !t.userId) return console.log(i + ' Cookie 缺 twid，拿不到自己 ID'), [];
        let o = p(e), r = w('following', o);
        if (o > 1 && !r) return [];
        let l = {
            userId: t.userId,
            count: 40,
            includePromotedContent: !1,
            withGrokTranslatedBio: !0
        };
        r && (l.cursor = r);
        try {
            let e = yield s('Following', l, t), { entries: r, cursor: a } = d(null == e ? void 0 : e.data);
            m('following', o, a);
            let p = [], w = new Set();
            for (let e of r){
                var _, c, u, b, g, f, h;
                let t = function(e) {
                    var t, n;
                    let o = null == e ? void 0 : e.content, i = (null == o || null == (n = o.itemContent) || null == (t = n.user_results) ? void 0 : t.result) || null;
                    return i && (i.legacy || i.core) ? i : null;
                }(e);
                if (!t) continue;
                let o = String(t.rest_id || '');
                if (!o || w.has(o)) continue;
                w.add(o);
                let i = (null == (_ = t.core) ? void 0 : _.name) || (null == (c = t.legacy) ? void 0 : c.name) || o, r = (null == (u = t.core) ? void 0 : u.screen_name) || (null == (b = t.legacy) ? void 0 : b.screen_name) || '', l = String((null == (g = t.avatar) ? void 0 : g.image_url) || (null == (f = t.legacy) ? void 0 : f.profile_image_url_https) || '').replace('_normal.', '_400x400.');
                p.push({
                    fans: (null == (h = t.legacy) ? void 0 : h.followers_count) || 0,
                    item: n({
                        id: 'user:' + o,
                        type: 'detail',
                        mediaType: 'movie',
                        title: i,
                        link: 'user:' + o,
                        subtitle: r ? '@' + r : void 0
                    }, l ? {
                        posterPath: l,
                        coverUrl: l,
                        coverRatio: 1
                    } : {})
                });
            }
            p.sort((e, t)=>t.fans - e.fans);
            let v = p.map((e)=>e.item);
            return console.log(i + ' Following page' + o + ' users=' + v.length), v;
        } catch (e) {
            return console.log(i + ' loadFollowing 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadGenreList = (e)=>t(function*() {
        let t = a(e || {});
        if (!v(t)) return [];
        let n = String((null == e ? void 0 : e.genreId) || '').trim(), o = /^user:(\d+)$/.exec(n) || /^(\d+)$/.exec(n);
        if (!o) return console.log(i + ' loadGenreList 未知 genreId: ' + n), [];
        let r = p(e);
        try {
            return yield g('UserVideoTimeline', {
                userId: o[1],
                count: 40,
                includePromotedContent: !1,
                withClientEventToken: !1,
                withBirdwatchNotes: !1,
                withVoice: !0
            }, t, 'user:' + o[1], r);
        } catch (e) {
            return console.log(i + ' loadGenreList 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadNvpusa = (e)=>t(function*() {
        a(e || {});
        let t = p(e);
        try {
            let e = yield h(), o = e.slice((t - 1) * 40, 40 * t);
            return console.log(i + ' 女菩萨 page' + t + ' 共' + e.length + ' 本页' + o.length), o.map((e)=>{
                let t, o, i = (t = String(e.avatar_url || ''), (o = /key=([^&]+)/.exec(t)) ? "https://img.boomboom.nyc.mn/" + decodeURIComponent(o[1]) : t.startsWith('http') ? t : ''), r = e.followers_count ? e.followers_count >= 10000 ? (e.followers_count / 10000).toFixed(1) + '万粉丝' : e.followers_count + '粉丝' : '';
                return n({
                    id: 'user:' + e.id,
                    type: 'detail',
                    mediaType: 'movie',
                    title: e.name || e.screen_name,
                    link: 'user:' + e.id,
                    subtitle: [
                        '@' + e.screen_name,
                        r
                    ].filter(Boolean).join(' · ')
                }, i ? {
                    posterPath: i,
                    coverUrl: i,
                    coverRatio: 1
                } : {});
            });
        } catch (e) {
            return console.log(i + ' loadNvpusa 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadNvpusaLatest = (e)=>t(function*() {
        let t = a(e || {});
        if (!v(t)) return [];
        let n = p(e);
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
                }, t), { entries: i } = d(null == e ? void 0 : e.data);
                for (let e of i){
                    let t = c(e);
                    if (!t) continue;
                    let n = u(t);
                    n && n.tweetId && o.push(n);
                }
            } catch (e) {
                console.log(i + ' 女菩萨最新 ' + n.screen_name + ' 失败: ' + ((null == e ? void 0 : e.message) || e));
            }
            let r = new Set(), l = o.filter((e)=>!r.has(e.tweetId) && r.add(e.tweetId));
            return l.sort((e, t)=>t.heat - e.heat), console.log(i + ' 女菩萨最新 page' + n + ' 博主' + e.length + ' 视频' + l.length), l.slice(0, 40).map(b);
        } catch (e) {
            return console.log(i + ' loadNvpusaLatest 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadCarousel = (e)=>t(function*() {
        let t = a(e || {});
        if (!v(t)) return [];
        try {
            let e = (yield h()).slice(0, 12), n = [];
            for (let o of e)try {
                let e = yield s('UserVideoTimeline', {
                    userId: String(o.id),
                    count: 10,
                    includePromotedContent: !1,
                    withClientEventToken: !1,
                    withBirdwatchNotes: !1,
                    withVoice: !0
                }, t), { entries: i } = d(null == e ? void 0 : e.data);
                for (let e of i){
                    let t = c(e);
                    if (!t) continue;
                    let o = u(t);
                    o && o.tweetId && n.push(o);
                }
            } catch (e) {
                console.log(i + ' 轮播 ' + o.screen_name + ' 失败: ' + ((null == e ? void 0 : e.message) || e));
            }
            let o = new Set(), r = n.filter((e)=>!o.has(e.tweetId) && o.add(e.tweetId));
            return r.sort((e, t)=>t.heat - e.heat), console.log(i + ' 轮播 博主' + e.length + ' 视频' + r.length + ' 取前8'), r.slice(0, 8).map(b);
        } catch (e) {
            return console.log(i + ' loadCarousel 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadDetail = (e)=>t(function*() {
        let t = String(e || '').trim(), r = /^user:(\d+)$/.exec(t);
        if (r) {
            let e = function() {
                let e = '';
                try {
                    e = String(Widget.storage.get('x:cookie') || '');
                } catch (e) {}
                return _(e);
            }(), o = [];
            if (v(e)) {
                let t = new Set(), n = (e)=>{
                    for (let n of e)t.has(String(n.id)) || (t.add(String(n.id)), o.push(n));
                };
                try {
                    for(let t = 1; t <= 4; t++){
                        let o = yield g('UserVideoTimeline', {
                            userId: r[1],
                            count: 40,
                            includePromotedContent: !1,
                            withClientEventToken: !1,
                            withBirdwatchNotes: !1,
                            withVoice: !0
                        }, e, 'user:' + r[1], t);
                        if (n(o), !o.length) break;
                    }
                } catch (e) {
                    console.log(i + ' loadDetail user UserVideoTimeline 失败: ' + ((null == e ? void 0 : e.message) || e));
                }
                if (o.length < 10) try {
                    for(let t = 1; t <= 3; t++){
                        let o = yield g('UserMedia', {
                            userId: r[1],
                            count: 40,
                            includePromotedContent: !1,
                            withClientEventToken: !1,
                            withBirdwatchNotes: !1,
                            withVoice: !0
                        }, e, 'usermedia:' + r[1], t);
                        if (n(o), !o.length) break;
                    }
                } catch (e) {
                    console.log(i + ' loadDetail user UserMedia 失败: ' + ((null == e ? void 0 : e.message) || e));
                }
            }
            return console.log(i + ' 博主 ' + r[1] + ' 视频共 ' + o.length), n({
                id: 'user:' + r[1],
                type: 'detail',
                title: '她的全部视频',
                link: t,
                mediaType: 'movie',
                description: o.length ? '共 ' + o.length + ' 条，点海报进视频详情播放' : '没拉到视频，可能是 Cookie 失效、账号受限或她暂无视频'
            }, o.length ? {
                relatedItems: o
            } : {});
        }
        let l = /^x:(\d+)$/.exec(t);
        if (!l) return console.log(i + ' loadDetail 非本站 link，沉默: ' + t.slice(0, 60)), [];
        let a = f(l[1]);
        if (!a) return {
            id: l[1],
            type: 'detail',
            title: 'X 帖子 ' + l[1],
            link: t,
            mediaType: 'movie',
            description: '帖子信息不在本地缓存里了，回列表刷新一次再点进来。'
        };
        let s = a.urls.length > 1 ? a.urls.map((e, t)=>o(n({
                id: a.tweetId + ':' + t,
                type: 'detail',
                title: '视频 ' + (t + 1),
                link: 'x:' + a.tweetId + ':' + t
            }, a.cover ? {
                posterPath: a.cover,
                coverUrl: a.cover,
                backdropPath: a.cover,
                coverRatio: 1.78
            } : {}), {
                mediaType: 'movie',
                season: 1,
                episode: t + 1
            })) : [];
        return n(o(n({
            id: a.tweetId,
            type: 'detail',
            title: a.title,
            link: 'x:' + a.tweetId
        }, a.cover ? {
            posterPath: a.cover,
            coverUrl: a.cover,
            backdropPath: a.cover,
            coverRatio: 1.78
        } : {}), {
            mediaType: s.length > 1 ? 'tv' : 'movie',
            description: [
                a.text,
                a.author ? '— ' + a.author + (a.handle ? ' @' + a.handle : '') : '',
                a.date
            ].filter(Boolean).join('\n') || void 0
        }), s.length ? {
            episodeItems: s
        } : {});
    })(), loadResource = (e)=>t(function*() {
        let t = String((null == e ? void 0 : e.link) || ''), n = String((null == e ? void 0 : e.id) || ''), o = /^x:(\d+)(?::(\d+))?$/.exec(t.trim()) || /^x:(\d+)(?::(\d+))?$/.exec(n.trim());
        if (o || (o = /^(\d+):(\d+)$/.exec(n.trim())), !o) return console.log(i + ' loadResource 非本站 id/link，沉默: ' + (t || n).slice(0, 60)), [];
        let r = f(o[1]);
        if (!r) return console.log(i + ' loadResource 无缓存 ' + o[1]), [];
        let l = o[2] ? parseInt(o[2], 10) : 0;
        if (0 === l && r.lines && r.lines.length) return console.log(i + ' 线路 ' + r.lines.map((e)=>e.name).join('/')), r.lines.map((e, t)=>({
                name: e.name + (0 === t ? ' 最高清' : ''),
                description: 'X 直链 MP4',
                url: e.url
            }));
        let _ = r.urls[l] || r.urls[0];
        return _ ? [
            {
                name: 'X 直链',
                description: '最高码率 MP4',
                url: _
            }
        ] : [];
    })();
