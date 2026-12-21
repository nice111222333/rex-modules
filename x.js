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
    version: "0.8.0",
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
            type: 'person',
            title: '关注的人',
            subtitle: '点进某个人看她的全部视频',
            functionName: 'loadFollowing',
            cacheDuration: 1800,
            params: [
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                },
                {
                    name: 'offset',
                    title: '偏移',
                    type: 'input',
                    value: '0'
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
            type: 'person',
            title: '女菩萨·X博主精选画廊',
            subtitle: '画廊蓝标认证博主，点进看她的全部视频',
            functionName: 'loadNvpusa',
            cacheDuration: 86400,
            params: [
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                },
                {
                    name: 'offset',
                    title: '偏移',
                    type: 'input',
                    value: '0'
                }
            ]
        },
        {
            id: 'musicGenres',
            type: 'video',
            title: '她的全部视频',
            functionName: 'loadGenreList',
            cacheDuration: 600,
            params: [
                {
                    name: 'genreId',
                    title: '用户 ID',
                    type: 'input',
                    value: ''
                },
                {
                    name: 'section',
                    title: '分区',
                    type: 'enumeration',
                    enumOptions: [
                        {
                            title: '资料',
                            value: 'profile'
                        },
                        {
                            title: '专辑',
                            value: 'albums'
                        },
                        {
                            title: '歌曲',
                            value: 'songs'
                        },
                        {
                            title: '歌手',
                            value: 'artists'
                        }
                    ]
                },
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'musicArtists',
            type: 'person',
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
                    name: 'section',
                    title: '分区',
                    type: 'enumeration',
                    enumOptions: [
                        {
                            title: '资料',
                            value: 'profile'
                        },
                        {
                            title: '专辑',
                            value: 'albums'
                        },
                        {
                            title: '歌曲',
                            value: 'songs'
                        },
                        {
                            title: '歌手',
                            value: 'artists'
                        }
                    ]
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
function s() {
    let e = '';
    try {
        e = String(Widget.storage.get('x:cookie') || '');
    } catch (e) {}
    return a(e);
}
function d() {
    try {
        return Date.now() < Number(Widget.storage.get('x:rlUntil') || 0);
    } catch (e) {
        return !1;
    }
}
function c(e, t) {
    try {
        let n = Widget.storage.get(e);
        if (!n) return null;
        let o = JSON.parse(String(n));
        if (o && Date.now() - o.at < t && Array.isArray(o.items)) return o.items;
    } catch (e) {}
    return null;
}
function u(e, t) {
    try {
        Widget.storage.set(e, JSON.stringify({
            at: Date.now(),
            items: t
        }));
    } catch (e) {}
}
function p(e, n, o) {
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
function b(e) {
    let t = [], n = '', o = new Set(), r = (e)=>{
        if (e && 'object' == typeof e) {
            if (Array.isArray(e)) return void e.forEach(r);
            if (Array.isArray(e.entries)) for (let r of e.entries){
                var i, l, a;
                let e = String((null == r ? void 0 : r.entryId) || '');
                e && !o.has(e) && (o.add(e), t.push(r)), (null == r || null == (i = r.content) ? void 0 : i.cursorType) === 'Bottom' && (null == r || null == (l = r.content) ? void 0 : l.value) && (n = String(r.content.value));
                let _ = null == r || null == (a = r.content) ? void 0 : a.items;
                if (Array.isArray(_)) for (let e of _){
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
function g(e) {
    var t, n, o, r, i, l;
    let a = null == e ? void 0 : e.content, _ = (null == a || null == (n = a.itemContent) || null == (t = n.tweet_results) ? void 0 : t.result) || (null == a || null == (r = a.content) || null == (o = r.tweetResult) ? void 0 : o.result) || (null == a || null == (l = a.itemContent) || null == (i = l.tweetResult) ? void 0 : i.result) || null;
    return _ && 'TweetWithVisibilityResults' === _.__typename && (_ = _.tweet), _ && _.legacy ? _ : null;
}
function w(e) {
    var t, n;
    let o = null == e ? void 0 : e.content, r = (null == o || null == (n = o.itemContent) || null == (t = n.user_results) ? void 0 : t.result) || null;
    return r && (r.legacy || r.core) ? r : null;
}
function m(e) {
    var t, n, o, r, i, l, a, _, s, d, c, u, p;
    let b = (null == (n = e.legacy) || null == (t = n.retweeted_status_result) ? void 0 : t.result) || e, g = b.legacy || {}, w = ((null == (o = g.extended_entities) ? void 0 : o.media) || (null == (r = g.entities) ? void 0 : r.media) || []).filter((e)=>'video' === e.type || 'animated_gif' === e.type);
    if (!w.length) return null;
    let m = (null == (l = b.core) || null == (i = l.user_results) ? void 0 : i.result) || {}, f = (null == (a = m.core) ? void 0 : a.name) || (null == (_ = m.legacy) ? void 0 : _.name) || '', v = (null == (s = m.core) ? void 0 : s.screen_name) || (null == (d = m.legacy) ? void 0 : d.screen_name) || '', h = String(g.full_text || '').replace(/https:\/\/t\.co\/\S+/g, '').trim(), y = [], k = [];
    for (let e of w){
        let t = ((null == (p = e.video_info) ? void 0 : p.variants) || []).filter((e)=>'video/mp4' === e.content_type), n = (e)=>{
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
    let I = '';
    try {
        let e = new Date(g.created_at);
        isNaN(e.getTime()) || (I = e.getFullYear() + '-' + String(e.getMonth() + 1).padStart(2, '0') + '-' + String(e.getDate()).padStart(2, '0'));
    } catch (e) {}
    return {
        tweetId: String(b.rest_id || g.id_str || ''),
        title: h.slice(0, 80) || f + ' 的视频',
        cover: w[0].media_url_https || '',
        author: f,
        handle: v,
        authorId: String(m.rest_id || v || f),
        ts: Date.parse(g.created_at) || 0,
        date: I,
        urls: y,
        text: h,
        views: parseInt(String((null == (c = b.views) ? void 0 : c.count) || '0'), 10) || 0,
        favs: g.favorite_count || 0,
        heat: (parseInt(String((null == (u = b.views) ? void 0 : u.count) || '0'), 10) || 0) + 10 * (g.favorite_count || 0),
        lines: k
    };
}
function f(e) {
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
        type: 'url',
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
function v(e) {
    let t = parseInt(String((null == e ? void 0 : e.page) || '1'), 10);
    return Number.isFinite(t) && t > 0 ? t : 1;
}
function h(e, t) {
    if (t <= 1) return '';
    try {
        return String(Widget.storage.get('cursor:' + e + ':' + t) || '');
    } catch (e) {
        return '';
    }
}
function y(e, t, n) {
    if (n) try {
        Widget.storage.set('cursor:' + e + ':' + (t + 1), n);
    } catch (e) {}
}
function k(e, n, o, i, l, a, _) {
    return t(function*() {
        let t = h(i, l);
        if (l > 1 && !t) return [];
        t && (n.cursor = t);
        let s = yield p(e, n, o), { entries: d, cursor: c } = b(null == s ? void 0 : s.data);
        y(i, l, c);
        let u = [], w = new Set();
        for (let e of d){
            let t = g(e);
            if (!t) continue;
            let n = m(t);
            !n || !n.tweetId || w.has(n.tweetId) || (w.add(n.tweetId), u.push(n));
        }
        let v = u;
        if (_) {
            let e = new Map();
            for (let t of u){
                let n = e.get(t.authorId);
                (!n || t.ts > n.ts) && e.set(t.authorId, t);
            }
            v = Array.from(e.values()).sort((e, t)=>t.ts - e.ts);
        } else a && v.sort((e, t)=>t.heat - e.heat);
        let k = v.map(f);
        return console.log(r + ' ' + e + ' page' + l + ' entries=' + d.length + ' videos=' + k.length), k;
    })();
}
function I(e) {
    return !!e.cookie && !!e.ct0 || (console.log(r + ' 未填 Cookie'), !1);
}
function x(e) {
    try {
        let t = String(Widget.storage.get('tweet:' + e) || '');
        if (!t) return null;
        let n = JSON.parse(t);
        return n && Array.isArray(n.urls) && n.urls.length ? n : null;
    } catch (e) {
        return null;
    }
}
function S() {
    return t(function*() {
        let e = yield Widget.http.get('https://img.boomboom.nyc.mn/data/archive.json', {
            headers: {
                'User-Agent': i,
                Accept: 'application/json'
            }
        }), t = 'number' == typeof (null == e ? void 0 : e.statusCode) ? e.statusCode : 200;
        if (t >= 400) throw Error('HTTP ' + t + ' archive');
        let n = 'string' == typeof (null == e ? void 0 : e.data) ? JSON.parse(e.data) : null == e ? void 0 : e.data, o = Array.isArray(n) ? n.filter((e)=>e && e.id && e.verified && !e.is_blocked && !e.is_suspended && (e.followers_count || 0) >= 500000) : [];
        return o.sort((e, t)=>(t.followers_count || 0) - (e.followers_count || 0)), o;
    })();
}
function A(e) {
    return t(function*() {
        let t = s();
        if (!I(t)) return null;
        try {
            var n, o;
            let r = yield p('TweetResultByRestId', {
                tweetId: e,
                withCommunity: !1,
                includePromotedContent: !1,
                withVoice: !0,
                withBirdwatchNotes: !1
            }, t), i = null == r || null == (o = r.data) || null == (n = o.tweetResult) ? void 0 : n.result;
            if (i && 'TweetWithVisibilityResults' === i.__typename && (i = i.tweet), !i || !i.legacy) return null;
            let l = m(i);
            if (l) try {
                Widget.storage.set('tweet:' + l.tweetId, JSON.stringify(l));
            } catch (e) {}
            return l;
        } catch (e) {
            return console.log(r + ' fetchTweetMeta 失败: ' + ((null == e ? void 0 : e.message) || e)), null;
        }
    })();
}
loadLatest = (e)=>t(function*() {
        let n = _(e || {});
        if (!I(n)) return [];
        let o = v(e), i = c('x:cache:latest:' + o, 1800000);
        if (i && i.length) return i;
        if (d()) return i || [];
        try {
            let e = Array.from((yield t(function*() {
                try {
                    let e = Widget.storage.get('x:followingIds');
                    if (e) {
                        let t = JSON.parse(String(e));
                        if (t && Date.now() - t.at < 3600000 && Array.isArray(t.ids) && t.ids.length) return new Set(t.ids.map(String));
                    }
                } catch (e) {}
                let e = new Set();
                try {
                    let t = null;
                    for(let o = 0; o < 5; o++){
                        let o = {
                            userId: n.userId,
                            count: 200,
                            includePromotedContent: !1
                        };
                        t && (o.cursor = t);
                        let r = yield p('Following', o, n), { entries: i, cursor: l } = b(null == r ? void 0 : r.data);
                        for (let t of i){
                            let n = w(t);
                            n && n.rest_id && e.add(String(n.rest_id));
                        }
                        if (!l || l === t) break;
                        t = l;
                    }
                    if (e.size) try {
                        Widget.storage.set('x:followingIds', JSON.stringify({
                            at: Date.now(),
                            ids: Array.from(e)
                        }));
                    } catch (e) {}
                    console.log(r + ' 关注名单 ' + e.size + ' 人');
                } catch (e) {
                    console.log(r + ' followingIds 失败: ' + ((null == e ? void 0 : e.message) || e));
                }
                return e;
            })())), i = e.slice((o - 1) * 15, 15 * o), l = [];
            for (let e of i)try {
                let t = yield p('UserVideoTimeline', {
                    userId: e,
                    count: 5,
                    includePromotedContent: !1,
                    withClientEventToken: !1,
                    withBirdwatchNotes: !1,
                    withVoice: !0
                }, n), { entries: o } = b(null == t ? void 0 : t.data), r = null;
                for (let t of o){
                    let n = g(t);
                    if (!n) continue;
                    let o = m(n);
                    o && o.authorId === e && (!r || o.ts > r.ts) && (r = o);
                }
                r && l.push(r);
            } catch (t) {
                if (console.log(r + ' 关注最新 ' + e + ' 失败: ' + ((null == t ? void 0 : t.message) || t)), String((null == t ? void 0 : t.message) || '').includes('429')) break;
            }
            l.sort((e, t)=>t.ts - e.ts);
            let a = l.map(f);
            return console.log(r + ' 关注最新 page' + o + ' 博主' + i.length + '/' + e.length + ' 视频' + a.length), a.length && u('x:cache:latest:' + o, a), a;
        } catch (e) {
            return console.log(r + ' loadLatest 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadLikes = (e)=>t(function*() {
        let t = _(e || {});
        if (!I(t)) return [];
        let n = v(e);
        try {
            return yield k('Likes', {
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
        if (null == e ? void 0 : e.peopleId) return loadPersonWorks(e);
        let t = _(e || {});
        if (!I(t) || !t.userId) return console.log(r + ' Cookie 缺 twid，拿不到自己 ID'), [];
        let o = v(e), i = Number((null == e ? void 0 : e.offset) || 0) || 0;
        try {
            let e = JSON.parse(String(Widget.storage.get('x:followingRows2') || 'null'));
            if (e && Date.now() - e.at < 1800000 && Array.isArray(e.items)) return e.items.slice(i);
        } catch (e) {}
        let l = h('following', o);
        if (o > 1 && !l) return [];
        let a = {
            userId: t.userId,
            count: 200,
            includePromotedContent: !1,
            withGrokTranslatedBio: !0
        };
        l && (a.cursor = l);
        try {
            let i = yield p('Following', a, t), { entries: l, cursor: _ } = b(null == i ? void 0 : i.data);
            y('following', o, _);
            let v = [], h = new Set();
            for (let e of l){
                var s, d, c, u, g, m, f, k;
                let t = w(e);
                if (!t) continue;
                let o = String(t.rest_id || '');
                if (!o || h.has(o) || 'number' == typeof (null == (s = t.legacy) ? void 0 : s.media_count) && 0 === t.legacy.media_count) continue;
                h.add(o);
                let r = (null == (d = t.core) ? void 0 : d.name) || (null == (c = t.legacy) ? void 0 : c.name) || o, i = (null == (u = t.core) ? void 0 : u.screen_name) || (null == (g = t.legacy) ? void 0 : g.screen_name) || '', l = String((null == (m = t.avatar) ? void 0 : m.image_url) || (null == (f = t.legacy) ? void 0 : f.profile_image_url_https) || '').replace('_normal.', '_400x400.');
                v.push({
                    fans: (null == (k = t.legacy) ? void 0 : k.followers_count) || 0,
                    item: n({
                        id: o,
                        type: 'url',
                        mediaType: 'movie',
                        link: 'user:' + o,
                        avatar: l || void 0,
                        title: r,
                        subtitle: i ? '@' + i : void 0
                    }, l ? {
                        posterPath: l,
                        coverUrl: l,
                        coverRatio: 1
                    } : {})
                });
            }
            v.sort((e, t)=>t.fans - e.fans);
            let I = v.map((e)=>e.item);
            try {
                Widget.storage.set('x:followingRows2', JSON.stringify({
                    at: Date.now(),
                    items: I
                }));
            } catch (e) {}
            let x = Number((null == e ? void 0 : e.offset) || 0) || 0, S = I.slice(x);
            return console.log(r + ' Following page' + o + ' users=' + S.length), S;
        } catch (e) {
            return console.log(r + ' loadFollowing 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadGenreList = (e)=>t(function*() {
        let t = _(e || {});
        if (!I(t)) return [];
        let i = String((null == e ? void 0 : e.genreId) || '').trim(), l = /^user:(\d+)$/.exec(i) || /^(\d+)$/.exec(i);
        if (!l) return console.log(r + ' loadGenreList 未知 genreId: ' + i), [];
        let a = v(e);
        try {
            let i = yield k('UserVideoTimeline', {
                userId: l[1],
                count: 40,
                includePromotedContent: !1,
                withClientEventToken: !1,
                withBirdwatchNotes: !1,
                withVoice: !0
            }, t, 'user:' + l[1], a);
            return console.log(r + ' loadGenreList ' + l[1] + ' section=' + String((null == e ? void 0 : e.section) || '') + ' 视频' + i.length), i.map((e)=>o(n({}, e), {
                    coverRatio: 0.667
                }));
        } catch (e) {
            return console.log(r + ' loadGenreList 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadNvpusa = (e)=>t(function*() {
        if (null == e ? void 0 : e.peopleId) return loadPersonWorks(e);
        _(e || {});
        let t = v(e);
        try {
            let o = yield S(), i = Number((null == e ? void 0 : e.offset) || 0) || 0, l = o.slice(i + (t - 1) * 300, i + 300 * t);
            return console.log(r + ' 女菩萨 page' + t + ' 共' + o.length + ' 本页' + l.length), l.map((e)=>{
                let t, o, r = (t = String(e.avatar_url || ''), (o = /key=([^&]+)/.exec(t)) ? "https://img.boomboom.nyc.mn/" + decodeURIComponent(o[1]) : t.startsWith('http') ? t : ''), i = e.followers_count ? e.followers_count >= 10000 ? (e.followers_count / 10000).toFixed(1) + '万粉丝' : e.followers_count + '粉丝' : '';
                return n({
                    id: String(e.id),
                    type: 'url',
                    mediaType: 'movie',
                    link: 'user:' + e.id,
                    avatar: r || void 0,
                    title: e.name || e.screen_name,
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
        if (!I(t)) return [];
        let n = v(e), o = c('x:cache:nvlatest7:' + n, 1800000);
        if (o && o.length) return o;
        if (d()) return o || [];
        try {
            let e = (yield S()).slice((n - 1) * 6, 6 * n), o = [];
            for (let n of e)try {
                let e = yield p('UserVideoTimeline', {
                    userId: String(n.id),
                    count: 5,
                    includePromotedContent: !1,
                    withClientEventToken: !1,
                    withBirdwatchNotes: !1,
                    withVoice: !0
                }, t), { entries: r } = b(null == e ? void 0 : e.data);
                for (let e of r){
                    let t = g(e);
                    if (!t) continue;
                    let n = m(t);
                    n && n.tweetId && o.push(n);
                }
            } catch (e) {
                if (console.log(r + ' 女菩萨最新 ' + n.screen_name + ' 失败: ' + ((null == e ? void 0 : e.message) || e)), String((null == e ? void 0 : e.message) || '').includes('429')) break;
            }
            let i = new Set(), l = o.filter((e)=>!i.has(e.tweetId) && i.add(e.tweetId)), a = new Map();
            for (let e of l){
                let t = a.get(e.authorId);
                (!t || e.ts > t.ts) && a.set(e.authorId, e);
            }
            let _ = Array.from(a.values());
            return _.sort((e, t)=>t.ts - e.ts), console.log(r + ' 女菩萨最新 page' + n + ' 博主' + e.length + ' 视频' + _.length), _.slice(0, 40).map(f);
        } catch (e) {
            return console.log(r + ' loadNvpusaLatest 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadCarousel = (e)=>t(function*() {
        let t = _(e || {});
        if (!I(t)) return [];
        let n = c('x:cache:carousel5', 1800000);
        if (n && n.length) return n;
        try {
            let e = (yield S()).slice(0, 6), n = [];
            for (let o of e)try {
                let e = yield p('UserVideoTimeline', {
                    userId: String(o.id),
                    count: 5,
                    includePromotedContent: !1,
                    withClientEventToken: !1,
                    withBirdwatchNotes: !1,
                    withVoice: !0
                }, t), { entries: r } = b(null == e ? void 0 : e.data);
                for (let e of r){
                    let t = g(e);
                    if (!t) continue;
                    let o = m(t);
                    o && o.tweetId && n.push(o);
                }
            } catch (e) {
                if (console.log(r + ' 轮播 ' + o.screen_name + ' 失败: ' + ((null == e ? void 0 : e.message) || e)), String((null == e ? void 0 : e.message) || '').includes('429')) break;
            }
            let o = new Set(), i = n.filter((e)=>!o.has(e.tweetId) && o.add(e.tweetId));
            i.sort((e, t)=>t.heat - e.heat), console.log(r + ' 轮播 博主' + e.length + ' 视频' + i.length + ' 取前8');
            let l = i.slice(0, 8).map(f);
            return l.length && u('x:cache:carousel5', l), l;
        } catch (e) {
            return console.log(r + ' loadCarousel 失败: ' + ((null == e ? void 0 : e.message) || e)), [];
        }
    })(), loadPersonWorks = (e)=>t(function*() {
        let t = _(e || {}), i = String((null == e ? void 0 : e.peopleId) || '').replace(/^user:/, '').trim();
        if (!/^\d+$/.test(i) || !I(t)) return console.log(r + ' loadPersonWorks 无效 peopleId: ' + i), [];
        let l = v(e);
        if (console.log(r + ' loadPersonWorks peopleId=' + i + ' section=' + String((null == e ? void 0 : e.section) || '')), (null == e ? void 0 : e.section) === 'artists') return [];
        if ((null == e ? void 0 : e.section) === 'profile') return [
            {
                id: i,
                type: 'person',
                mediaType: 'person',
                title: '她的全部视频'
            }
        ];
        let a = new Set(), s = [], d = (e)=>{
            for (let t of e)a.has(String(t.id)) || (a.add(String(t.id)), s.push(t));
        };
        try {
            d((yield k('UserVideoTimeline', {
                userId: i,
                count: 100,
                includePromotedContent: !1,
                withClientEventToken: !1,
                withBirdwatchNotes: !1,
                withVoice: !0
            }, t, 'user:' + i, l)));
        } catch (e) {
            console.log(r + ' loadPersonWorks 失败: ' + ((null == e ? void 0 : e.message) || e));
        }
        if (1 === l && s.length < 10) try {
            d((yield k('UserMedia', {
                userId: i,
                count: 100,
                includePromotedContent: !1,
                withClientEventToken: !1,
                withBirdwatchNotes: !1,
                withVoice: !0
            }, t, 'usermedia:' + i, 1)));
        } catch (e) {
            console.log(r + ' loadPersonWorks UserMedia 失败: ' + ((null == e ? void 0 : e.message) || e));
        }
        return console.log(r + ' loadPersonWorks ' + i + ' page' + l + ' 视频' + s.length), s.map((e)=>o(n({}, e), {
                coverRatio: 0.667
            }));
    })(), loadDetail = (e)=>t(function*() {
        let t = String(e || '').trim(), i = /^user:(\d+)$/.exec(t);
        if (i) {
            let e = s(), l = [];
            if (I(e)) {
                let t = new Set(), n = (e)=>{
                    for (let n of e)t.has(String(n.id)) || (t.add(String(n.id)), l.push(n));
                };
                try {
                    for(let t = 1; t <= 2; t++){
                        let o = yield k('UserVideoTimeline', {
                            userId: i[1],
                            count: 40,
                            includePromotedContent: !1,
                            withClientEventToken: !1,
                            withBirdwatchNotes: !1,
                            withVoice: !0
                        }, e, 'user:' + i[1], t);
                        if (n(o), !o.length) break;
                    }
                } catch (e) {
                    console.log(r + ' loadDetail user UserVideoTimeline 失败: ' + ((null == e ? void 0 : e.message) || e));
                }
                if (l.length < 10) try {
                    for(let t = 1; t <= 1; t++){
                        let o = yield k('UserMedia', {
                            userId: i[1],
                            count: 40,
                            includePromotedContent: !1,
                            withClientEventToken: !1,
                            withBirdwatchNotes: !1,
                            withVoice: !0
                        }, e, 'usermedia:' + i[1], t);
                        if (n(o), !o.length) break;
                    }
                } catch (e) {
                    console.log(r + ' loadDetail user UserMedia 失败: ' + ((null == e ? void 0 : e.message) || e));
                }
            }
            return console.log(r + ' 博主 ' + i[1] + ' 视频共 ' + l.length), {
                id: 'user:' + i[1],
                type: 'url',
                link: t,
                mediaType: 'tv',
                title: '她的全部视频',
                description: l.length ? '共 ' + l.length + ' 条' : '没拉到视频',
                episodeItems: l.map((e, t)=>o(n({}, e), {
                        season: 1,
                        episode: t + 1
                    }))
            };
        }
        let l = /^x:(\d+)$/.exec(t);
        if (!l) return console.log(r + ' loadDetail 非本站 link，沉默: ' + t.slice(0, 60)), [];
        let a = x(l[1]) || (yield A(l[1]));
        if (!a) return {
            id: l[1],
            type: 'url',
            title: 'X 帖子 ' + l[1],
            link: t,
            mediaType: 'movie',
            description: '帖子信息拉取失败，回列表刷新一次再点进来。'
        };
        let _ = a.urls.length > 1 ? a.urls.map((e, t)=>o(n({
                id: a.tweetId + ':' + t,
                type: 'url',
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
            type: 'url',
            title: a.title,
            link: 'x:' + a.tweetId
        }, a.cover ? {
            posterPath: a.cover,
            coverUrl: a.cover,
            backdropPath: a.cover,
            coverRatio: 1.78
        } : {}), {
            mediaType: _.length > 1 ? 'tv' : 'movie',
            description: [
                a.text,
                a.author ? '— ' + a.author + (a.handle ? ' @' + a.handle : '') : '',
                a.date
            ].filter(Boolean).join('\n') || void 0
        }), _.length ? {
            episodeItems: _
        } : {}, a.authorId ? {
            peoples: [
                {
                    id: a.authorId,
                    title: a.author || '博主',
                    role: '作者'
                }
            ],
            genreItems: [
                {
                    id: 'user:' + a.authorId,
                    title: '她的全部作品',
                    link: 'user:' + a.authorId
                }
            ]
        } : {});
    })(), loadResource = (e)=>t(function*() {
        let t = String((null == e ? void 0 : e.link) || ''), n = String((null == e ? void 0 : e.id) || ''), o = /^x:(\d+)(?::(\d+))?$/.exec(t.trim()) || /^x:(\d+)(?::(\d+))?$/.exec(n.trim());
        if (o || (o = /^(\d+):(\d+)$/.exec(n.trim())), !o) return console.log(r + ' loadResource 非本站 id/link，沉默: ' + (t || n).slice(0, 60)), [];
        let i = x(o[1]);
        if (i || (i = yield A(o[1])), !i) return console.log(r + ' loadResource 无缓存且现拉失败 ' + o[1]), [];
        let l = o[2] ? parseInt(o[2], 10) : 0;
        if (0 === l && i.lines && i.lines.length) return console.log(r + ' 线路 ' + i.lines.map((e)=>e.name).join('/')), i.lines.map((e, t)=>({
                name: e.name + (0 === t ? ' 最高清' : ''),
                description: 'X 直链 MP4',
                url: e.url
            }));
        let a = i.urls[l] || i.urls[0];
        return a ? [
            {
                name: 'X 直链',
                description: '最高码率 MP4',
                url: a
            }
        ] : [];
    })();
