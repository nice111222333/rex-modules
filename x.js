function e(e, t, n, o, r, i, _) {
    try {
        var l = e[i](_), a = l.value;
    } catch (e) {
        n(e);
        return;
    }
    l.done ? t(a) : Promise.resolve(a).then(o, r);
}
function t(t) {
    return function() {
        var n = this, o = arguments;
        return new Promise(function(r, i) {
            var _ = t.apply(n, o);
            function l(t) {
                e(_, r, i, l, a, "next", t);
            }
            function a(t) {
                e(_, r, i, l, a, "throw", t);
            }
            l(void 0);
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
    version: "0.3.6",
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
            id: 'loadPersonWorks',
            title: '她的全部视频',
            subtitle: '点博主头像进入',
            functionName: 'loadPersonWorks',
            cacheDuration: 600,
            params: [
                {
                    name: 'peopleId',
                    title: '人物ID',
                    type: 'input',
                    value: ''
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
let r = '[x-rex]', i = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', _ = {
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
    },
    TweetResultByRestId: {
        queryId: "U8lc5aomF5krJzZ9vJ9wxg",
        features: {
            creator_subscriptions_tweet_preview_api_enabled: !0,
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
            rweb_cashtags_enabled: !0,
            freedom_of_speech_not_reach_fetch_enabled: !0,
            standardized_nudges_misinfo: !0,
            tweet_with_visibility_results_prefer_gql_limited_actions_policy_enabled: !0,
            longform_notetweets_rich_text_read_enabled: !0,
            longform_notetweets_inline_media_enabled: !1,
            profile_label_improvements_pcf_label_in_post_enabled: !0,
            responsive_web_profile_redirect_enabled: !0,
            rweb_tipjar_consumption_enabled: !1,
            verified_phone_label_enabled: !1,
            responsive_web_nested_quote_preview_enabled: !0,
            responsive_web_grok_image_annotation_enabled: !0,
            responsive_web_grok_imagine_annotation_enabled: !0,
            responsive_web_made_on_x_label_enabled: !1,
            responsive_web_grok_community_note_auto_translation_is_enabled: !0,
            responsive_web_graphql_timeline_navigation_enabled: !0
        },
        fieldToggles: {
            withArticleRichContentState: !0,
            withArticlePlainText: !1,
            withArticleSummaryText: !0,
            withArticleVoiceOver: !0,
            withPayments: !1
        }
    }
};
function l(e) {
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
    return l(t);
}
function s() {
    let e = '';
    try {
        e = String(Widget.storage.get('x:cookie') || '');
    } catch (e) {}
    return l(e);
}
function d(e, n, o) {
    return t(function*() {
        let t = _[e], r = 'https://x.com/i/api/graphql/' + t.queryId + '/' + e + '?variables=' + encodeURIComponent(JSON.stringify(n)) + '&features=' + encodeURIComponent(JSON.stringify(t.features));
        t.fieldToggles && (r += '&fieldToggles=' + encodeURIComponent(JSON.stringify(t.fieldToggles)));
        let l = yield Widget.http.get(r, {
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
        }), a = 'number' == typeof (null == l ? void 0 : l.statusCode) ? l.statusCode : 200;
        if (a >= 400) throw Error('HTTP ' + a + ' ' + e);
        let s = null == l ? void 0 : l.data;
        return 'string' == typeof s ? JSON.parse(s) : s;
    })();
}
function c(e) {
    let t = [], n = '', o = new Set(), r = (e)=>{
        if (e && 'object' == typeof e) {
            if (Array.isArray(e)) return void e.forEach(r);
            if (Array.isArray(e.entries)) for (let r of e.entries){
                var i, _, l;
                let e = String((null == r ? void 0 : r.entryId) || '');
                e && !o.has(e) && (o.add(e), t.push(r)), (null == r || null == (i = r.content) ? void 0 : i.cursorType) === 'Bottom' && (null == r || null == (_ = r.content) ? void 0 : _.value) && (n = String(r.content.value));
                let a = null == r || null == (l = r.content) ? void 0 : l.items;
                if (Array.isArray(a)) for (let e of a){
                    let n = String((null == e ? void 0 : e.entryId) || '');
                    n && !o.has(n) && (o.add(n), t.push({
                        entryId: n,
                        content: (null == e ? void 0 : e.item) || e
                    }));
                }
            }
            for (let t of (e.entry && 'object' == typeof e.entry && r(e.entry), Object.keys(e)))'entries' !== t && r(e[t]);
        }
    };
    return r(e), {
        entries: t,
        cursor: n
    };
}
function u(e) {
    var t, n, o, r, i, _;
    let l = null == e ? void 0 : e.content, a = (null == l || null == (n = l.itemContent) || null == (t = n.tweet_results) ? void 0 : t.result) || (null == l || null == (r = l.content) || null == (o = r.tweetResult) ? void 0 : o.result) || (null == l || null == (_ = l.itemContent) || null == (i = _.tweetResult) ? void 0 : i.result) || null;
    return a && 'TweetWithVisibilityResults' === a.__typename && (a = a.tweet), a && a.legacy ? a : null;
}
function b(e) {
    var t, n, o, r, i, _, l, a, s, d, c, u, b;
    let p = (null == (n = e.legacy) || null == (t = n.retweeted_status_result) ? void 0 : t.result) || e, w = p.legacy || {}, g = ((null == (o = w.extended_entities) ? void 0 : o.media) || (null == (r = w.entities) ? void 0 : r.media) || []).filter((e)=>'video' === e.type || 'animated_gif' === e.type);
    if (!g.length) return null;
    let m = (null == (_ = p.core) || null == (i = _.user_results) ? void 0 : i.result) || {}, v = (null == (l = m.core) ? void 0 : l.name) || (null == (a = m.legacy) ? void 0 : a.name) || '', f = (null == (s = m.core) ? void 0 : s.screen_name) || (null == (d = m.legacy) ? void 0 : d.screen_name) || '', h = String(w.full_text || '').replace(/https:\/\/t\.co\/\S+/g, '').trim(), y = [], k = [];
    for (let e of g){
        let t = ((null == (b = e.video_info) ? void 0 : b.variants) || []).filter((e)=>'video/mp4' === e.content_type), n = (e)=>{
            let t = /(\d+)x(\d+)/.exec(String(e.url || '')), n = t ? parseInt(t[1], 10) * parseInt(t[2], 10) : 0;
            return 1000 * (e.bitrate || 0) + n;
        };
        if (t.sort((e, t)=>n(t) - n(e)), t.length && y.push(t[0].url), !k.length) for (let e of t){
            let t = /(\d+)x(\d+)/.exec(String(e.url || '')), n = t ? t[2] + 'p' : e.bitrate ? Math.round(e.bitrate / 1000) + 'kbps' : 'MP4';
            k.some((e)=>e.name === n) || k.push({
                name: n,
                url: e.url
            });
        }
    }
    if (!y.length) return null;
    let x = '';
    try {
        let e = new Date(w.created_at);
        isNaN(e.getTime()) || (x = e.getFullYear() + '-' + String(e.getMonth() + 1).padStart(2, '0') + '-' + String(e.getDate()).padStart(2, '0'));
    } catch (e) {}
    return {
        tweetId: String(p.rest_id || w.id_str || ''),
        title: h.slice(0, 80) || v + ' 的视频',
        cover: g[0].media_url_https || '',
        author: v,
        handle: f,
        authorId: String(m.rest_id || f || v),
        ts: Date.parse(w.created_at) || 0,
        date: x,
        urls: y,
        text: h,
        views: parseInt(String((null == (c = p.views) ? void 0 : c.count) || '0'), 10) || 0,
        favs: w.favorite_count || 0,
        heat: (parseInt(String((null == (u = p.views) ? void 0 : u.count) || '0'), 10) || 0) + 10 * (w.favorite_count || 0),
        lines: k
    };
}
function p(e) {
    try {
        Widget.storage.set('tweet:' + e.tweetId, JSON.stringify(e));
    } catch (e) {}
    let t = e.views ? e.views >= 10000 ? (e.views / 10000).toFixed(1) + '万播放' : e.views + '播放' : e.favs ? e.favs + '赞' : '', r = [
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
        subtitle: r.join(' · ') || void 0
    });
}
function w(e) {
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
function v(e, n, o, i, _, l, a) {
    return t(function*() {
        let t = g(i, _);
        if (_ > 1 && !t) return [];
        t && (n.cursor = t);
        let s = yield d(e, n, o), { entries: w, cursor: v } = c(null == s ? void 0 : s.data);
        m(i, _, v);
        let f = [], h = new Set();
        for (let e of w){
            let t = u(e);
            if (!t) continue;
            let n = b(t);
            !n || !n.tweetId || h.has(n.tweetId) || (h.add(n.tweetId), f.push(n));
        }
        let y = f;
        if (a) {
            let e = new Map();
            for (let t of f){
                let n = e.get(t.authorId);
                (!n || t.ts > n.ts) && e.set(t.authorId, t);
            }
            y = Array.from(e.values()).sort((e, t)=>t.ts - e.ts);
        } else l && y.sort((e, t)=>t.heat - e.heat);
        let k = y.map(p);
        return console.log(r + ' ' + e + ' page' + _ + ' entries=' + w.length + ' videos=' + k.length), k;
    })();
}
function f(e) {
    return !!e.cookie && !!e.ct0 || (console.log(r + ' 未填 Cookie'), !1);
}
function h(e) {
    try {
        let t = String(Widget.storage.get('tweet:' + e) || '');
        if (!t) return null;
        let n = JSON.parse(t);
        return n && Array.isArray(n.urls) && n.urls.length ? n : null;
    } catch (e) {
        return null;
    }
}
function y() {
    return t(function*() {
        let e = yield Widget.http.get('https://img.boomboom.nyc.mn/data/archive.json', {
            headers: {
                'User-Agent': i,
                Accept: 'application/json'
            }
        }), t = 'number' == typeof (null == e ? void 0 : e.statusCode) ? e.statusCode : 200;
        if (t >= 400) throw Error('HTTP ' + t + ' archive');
        let n = 'string' == typeof (null == e ? void 0 : e.data) ? JSON.parse(e.data) : null == e ? void 0 : e.data, o = Array.isArray(n) ? n.filter((e)=>e && e.id && e.verified && !e.is_blocked && !e.is_suspended) : [];
        return o.sort((e, t)=>(t.followers_count || 0) - (e.followers_count || 0)), o;
    })();
}
function k(e) {
    return t(function*() {
        let t = s();
        if (!f(t)) return null;
        try {
            var n, o;
            let r = yield d('TweetResultByRestId', {
                tweetId: e,
                withCommunity: !1,
                includePromotedContent: !1,
                withVoice: !0,
                withBirdwatchNotes: !1
            }, t), i = null == r || null == (o = r.data) || null == (n = o.tweetResult) ? void 0 : n.result;
            if (i && 'TweetWithVisibilityResults' === i.__typename && (i = i.tweet), !i || !i.legacy) return null;
            let _ = b(i);
            if (_) try {
                Widget.storage.set('tweet:' + _.tweetId, JSON.stringify(_));
            } catch (e) {}
            return _;
        } catch (e) {
            return console.log(r + ' fetchTweetMeta 失败: ' + ((null == e ? void 0 : e.message) || e)), null;
        }
    })();
}
loadLatest = (e)=>t(function*() {
        let t = a(e || {});
        if (!f(t)) return [];
        let o = w(e);
        try {
            let e = {
                count: 100,
                includePromotedContent: !1,
                requestContext: 'launch',
                seenTweetIds: [],
                enableRanking: !1
            }, r = yield v('HomeLatestTimeline', n({}, e), t, 'latest', o, !1, !0);
            if (1 !== o || r.length >= 12) return r;
            let i = yield v('HomeLatestTimeline', n({}, e), t, 'latest', 2, !1, !0), _ = new Set(r.map((e)=>String(e.id)));
            return r.concat(i.filter((e)=>!_.has(String(e.id))));
        } catch (e) {
            return console.log(r + ' loadLatest 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadLikes = (e)=>t(function*() {
        let t = a(e || {});
        if (!f(t) || !t.userId) return console.log(r + ' Cookie 缺 twid，拿不到自己 ID'), [];
        let n = w(e);
        try {
            return yield v('Likes', {
                userId: t.userId,
                count: 40,
                includePromotedContent: !1,
                withClientEventToken: !1,
                withBirdwatchNotes: !1,
                withVoice: !0
            }, t, 'likes', n, !0);
        } catch (e) {
            return console.log(r + ' loadLikes 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadFollowing = (e)=>t(function*() {
        let t = a(e || {});
        if (!f(t) || !t.userId) return console.log(r + ' Cookie 缺 twid，拿不到自己 ID'), [];
        let o = w(e), i = g('following', o);
        if (o > 1 && !i) return [];
        let _ = {
            userId: t.userId,
            count: 40,
            includePromotedContent: !1,
            withGrokTranslatedBio: !0
        };
        i && (_.cursor = i);
        try {
            let e = yield d('Following', _, t), { entries: i, cursor: a } = c(null == e ? void 0 : e.data);
            m('following', o, a);
            let w = [], g = new Set();
            for (let e of i){
                var l, s, u, b, p, v, h;
                let t = function(e) {
                    var t, n;
                    let o = null == e ? void 0 : e.content, r = (null == o || null == (n = o.itemContent) || null == (t = n.user_results) ? void 0 : t.result) || null;
                    return r && (r.legacy || r.core) ? r : null;
                }(e);
                if (!t) continue;
                let o = String(t.rest_id || '');
                if (!o || g.has(o)) continue;
                g.add(o);
                let r = (null == (l = t.core) ? void 0 : l.name) || (null == (s = t.legacy) ? void 0 : s.name) || o, i = (null == (u = t.core) ? void 0 : u.screen_name) || (null == (b = t.legacy) ? void 0 : b.screen_name) || '', _ = String((null == (p = t.avatar) ? void 0 : p.image_url) || (null == (v = t.legacy) ? void 0 : v.profile_image_url_https) || '').replace('_normal.', '_400x400.');
                w.push({
                    fans: (null == (h = t.legacy) ? void 0 : h.followers_count) || 0,
                    item: n({
                        id: o,
                        type: 'person',
                        mediaType: 'person',
                        avatar: _ || void 0,
                        title: r,
                        link: 'user:' + o,
                        subtitle: i ? '@' + i : void 0
                    }, _ ? {
                        posterPath: _,
                        coverUrl: _,
                        coverRatio: 1
                    } : {})
                });
            }
            w.sort((e, t)=>t.fans - e.fans);
            let f = w.map((e)=>e.item);
            return console.log(r + ' Following page' + o + ' users=' + f.length), f;
        } catch (e) {
            return console.log(r + ' loadFollowing 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadGenreList = (e)=>t(function*() {
        let t = a(e || {});
        if (!f(t)) return [];
        let n = String((null == e ? void 0 : e.genreId) || '').trim(), o = /^user:(\d+)$/.exec(n) || /^(\d+)$/.exec(n);
        if (!o) return console.log(r + ' loadGenreList 未知 genreId: ' + n), [];
        let i = w(e);
        try {
            return yield v('UserVideoTimeline', {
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
        a(e || {});
        let t = w(e);
        try {
            let e = yield y(), o = e.slice((t - 1) * 40, 40 * t);
            return console.log(r + ' 女菩萨 page' + t + ' 共' + e.length + ' 本页' + o.length), o.map((e)=>{
                let t, o, r = (t = String(e.avatar_url || ''), (o = /key=([^&]+)/.exec(t)) ? "https://img.boomboom.nyc.mn/" + decodeURIComponent(o[1]) : t.startsWith('http') ? t : ''), i = e.followers_count ? e.followers_count >= 10000 ? (e.followers_count / 10000).toFixed(1) + '万粉丝' : e.followers_count + '粉丝' : '';
                return n({
                    id: String(e.id),
                    type: 'person',
                    mediaType: 'person',
                    avatar: r || void 0,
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
        let t = a(e || {});
        if (!f(t)) return [];
        let n = w(e);
        try {
            let e = (yield y()).slice((n - 1) * 6, 6 * n), o = [];
            for (let n of e)try {
                let e = yield d('UserVideoTimeline', {
                    userId: String(n.id),
                    count: 10,
                    includePromotedContent: !1,
                    withClientEventToken: !1,
                    withBirdwatchNotes: !1,
                    withVoice: !0
                }, t), { entries: r } = c(null == e ? void 0 : e.data);
                for (let e of r){
                    let t = u(e);
                    if (!t) continue;
                    let n = b(t);
                    n && n.tweetId && o.push(n);
                }
            } catch (e) {
                if (console.log(r + ' 女菩萨最新 ' + n.screen_name + ' 失败: ' + ((null == e ? void 0 : e.message) || e)), String((null == e ? void 0 : e.message) || '').includes('429')) break;
            }
            let i = new Set(), _ = o.filter((e)=>!i.has(e.tweetId) && i.add(e.tweetId)), l = new Map();
            for (let e of _){
                let t = l.get(e.authorId);
                (!t || e.ts > t.ts) && l.set(e.authorId, e);
            }
            let a = Array.from(l.values());
            return a.sort((e, t)=>t.heat - e.heat), console.log(r + ' 女菩萨最新 page' + n + ' 博主' + e.length + ' 视频' + a.length), a.slice(0, 40).map(p);
        } catch (e) {
            return console.log(r + ' loadNvpusaLatest 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadCarousel = (e)=>t(function*() {
        let t = a(e || {});
        if (!f(t)) return [];
        try {
            let e = (yield y()).slice(0, 6), n = [];
            for (let o of e)try {
                let e = yield d('UserVideoTimeline', {
                    userId: String(o.id),
                    count: 10,
                    includePromotedContent: !1,
                    withClientEventToken: !1,
                    withBirdwatchNotes: !1,
                    withVoice: !0
                }, t), { entries: r } = c(null == e ? void 0 : e.data);
                for (let e of r){
                    let t = u(e);
                    if (!t) continue;
                    let o = b(t);
                    o && o.tweetId && n.push(o);
                }
            } catch (e) {
                if (console.log(r + ' 轮播 ' + o.screen_name + ' 失败: ' + ((null == e ? void 0 : e.message) || e)), String((null == e ? void 0 : e.message) || '').includes('429')) break;
            }
            let o = new Set(), i = n.filter((e)=>!o.has(e.tweetId) && o.add(e.tweetId));
            return i.sort((e, t)=>t.heat - e.heat), console.log(r + ' 轮播 博主' + e.length + ' 视频' + i.length + ' 取前8'), i.slice(0, 8).map(p);
        } catch (e) {
            return console.log(r + ' loadCarousel 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadPersonWorks = (e)=>t(function*() {
        let t = a(e || {}), n = String((null == e ? void 0 : e.peopleId) || '').replace(/^user:/, '').trim();
        if (!/^\d+$/.test(n) || !f(t)) return console.log(r + ' loadPersonWorks 无效 peopleId: ' + n), [];
        let o = w(e), i = new Set(), _ = [], l = (e)=>{
            for (let t of e)i.has(String(t.id)) || (i.add(String(t.id)), _.push(t));
        };
        try {
            l((yield v('UserVideoTimeline', {
                userId: n,
                count: 40,
                includePromotedContent: !1,
                withClientEventToken: !1,
                withBirdwatchNotes: !1,
                withVoice: !0
            }, t, 'user:' + n, o)));
        } catch (e) {
            console.log(r + ' loadPersonWorks 失败: ' + ((null == e ? void 0 : e.message) || e));
        }
        if (1 === o && _.length < 10) try {
            l((yield v('UserMedia', {
                userId: n,
                count: 40,
                includePromotedContent: !1,
                withClientEventToken: !1,
                withBirdwatchNotes: !1,
                withVoice: !0
            }, t, 'usermedia:' + n, 1)));
        } catch (e) {
            console.log(r + ' loadPersonWorks UserMedia 失败: ' + ((null == e ? void 0 : e.message) || e));
        }
        return console.log(r + ' loadPersonWorks ' + n + ' page' + o + ' 视频' + _.length), _;
    })(), loadDetail = (e)=>t(function*() {
        let t = String(e || '').trim(), i = /^user:(\d+)$/.exec(t);
        if (i) {
            let e = s(), t = [];
            if (f(e)) {
                let n = new Set(), o = (e)=>{
                    for (let o of e)n.has(String(o.id)) || (n.add(String(o.id)), t.push(o));
                };
                try {
                    for(let t = 1; t <= 2; t++){
                        let n = yield v('UserVideoTimeline', {
                            userId: i[1],
                            count: 40,
                            includePromotedContent: !1,
                            withClientEventToken: !1,
                            withBirdwatchNotes: !1,
                            withVoice: !0
                        }, e, 'user:' + i[1], t);
                        if (o(n), !n.length) break;
                    }
                } catch (e) {
                    console.log(r + ' loadDetail user UserVideoTimeline 失败: ' + ((null == e ? void 0 : e.message) || e));
                }
                if (t.length < 10) try {
                    for(let t = 1; t <= 1; t++){
                        let n = yield v('UserMedia', {
                            userId: i[1],
                            count: 40,
                            includePromotedContent: !1,
                            withClientEventToken: !1,
                            withBirdwatchNotes: !1,
                            withVoice: !0
                        }, e, 'usermedia:' + i[1], t);
                        if (o(n), !n.length) break;
                    }
                } catch (e) {
                    console.log(r + ' loadDetail user UserMedia 失败: ' + ((null == e ? void 0 : e.message) || e));
                }
            }
            return console.log(r + ' 博主 ' + i[1] + ' 视频共 ' + t.length), t;
        }
        let _ = /^x:(\d+)$/.exec(t);
        if (!_) return console.log(r + ' loadDetail 非本站 link，沉默: ' + t.slice(0, 60)), [];
        let l = h(_[1]) || (yield k(_[1]));
        if (!l) return {
            id: _[1],
            type: 'detail',
            title: 'X 帖子 ' + _[1],
            link: t,
            mediaType: 'movie',
            description: '帖子信息拉取失败，回列表刷新一次再点进来。'
        };
        let a = l.urls.length > 1 ? l.urls.map((e, t)=>o(n({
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
            mediaType: a.length > 1 ? 'tv' : 'movie',
            description: [
                l.text,
                l.author ? '— ' + l.author + (l.handle ? ' @' + l.handle : '') : '',
                l.date
            ].filter(Boolean).join('\n') || void 0
        }), a.length ? {
            episodeItems: a
        } : {});
    })(), loadResource = (e)=>t(function*() {
        let t = String((null == e ? void 0 : e.link) || ''), n = String((null == e ? void 0 : e.id) || ''), o = /^x:(\d+)(?::(\d+))?$/.exec(t.trim()) || /^x:(\d+)(?::(\d+))?$/.exec(n.trim());
        if (o || (o = /^(\d+):(\d+)$/.exec(n.trim())), !o) return console.log(r + ' loadResource 非本站 id/link，沉默: ' + (t || n).slice(0, 60)), [];
        let i = h(o[1]);
        if (i || (i = yield k(o[1])), !i) return console.log(r + ' loadResource 无缓存且现拉失败 ' + o[1]), [];
        let _ = o[2] ? parseInt(o[2], 10) : 0;
        if (0 === _ && i.lines && i.lines.length) return console.log(r + ' 线路 ' + i.lines.map((e)=>e.name).join('/')), i.lines.map((e, t)=>({
                name: e.name + (0 === t ? ' 最高清' : ''),
                description: 'X 直链 MP4',
                url: e.url
            }));
        let l = i.urls[_] || i.urls[0];
        return l ? [
            {
                name: 'X 直链',
                description: '最高码率 MP4',
                url: l
            }
        ] : [];
    })();
