function e(e, t, i, a, n, l, r) {
    try {
        var o = e[l](r), u = o.value;
    } catch (e) {
        i(e);
        return;
    }
    o.done ? t(u) : Promise.resolve(u).then(a, n);
}
function t(t) {
    return function() {
        var i = this, a = arguments;
        return new Promise(function(n, l) {
            var r = t.apply(i, a);
            function o(t) {
                e(r, n, l, o, u, "next", t);
            }
            function u(t) {
                e(r, n, l, o, u, "throw", t);
            }
            o(void 0);
        });
    };
}
function i(e) {
    for(var t = 1; t < arguments.length; t++){
        var i = null != arguments[t] ? arguments[t] : {}, a = Object.keys(i);
        "function" == typeof Object.getOwnPropertySymbols && (a = a.concat(Object.getOwnPropertySymbols(i).filter(function(e) {
            return Object.getOwnPropertyDescriptor(i, e).enumerable;
        }))), a.forEach(function(t) {
            var a;
            a = i[t], t in e ? Object.defineProperty(e, t, {
                value: a,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = a;
        });
    }
    return e;
}
function a(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var i = Object.getOwnPropertySymbols(e);
            t.push.apply(t, i);
        }
        return t;
    })(Object(t)).forEach(function(i) {
        Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(t, i));
    }), e;
}
let n = [
    {
        title: 'TMDB 电影',
        value: 'tmdb-movie'
    },
    {
        title: 'TMDB 剧集',
        value: 'tmdb-tv'
    },
    {
        title: '爱奇艺',
        value: 'cn-iqiyi'
    },
    {
        title: '腾讯视频',
        value: 'cn-tencent'
    },
    {
        title: '优酷',
        value: 'cn-youku'
    },
    {
        title: '芒果TV',
        value: 'cn-mango'
    },
    {
        title: 'Netflix',
        value: '8'
    },
    {
        title: 'Apple TV+',
        value: '350'
    },
    {
        title: 'Disney+',
        value: '337'
    },
    {
        title: 'Prime Video',
        value: '119'
    },
    {
        title: 'HBO Max',
        value: '1899'
    },
    {
        title: 'Hulu',
        value: '15'
    },
    {
        title: 'Paramount+',
        value: '531'
    }
];
WidgetMetadata = {
    id: 'v7777-noctra-home',
    title: '影视榜单',
    description: '按 Noctra 首页结构排的影视榜单：今日趋势轮播、热门推荐、口碑与热播（多平台）、院线与剧集日历、精选合集、每日放送·番剧与动画、地区口碑精选、典藏片库、本周焦点影人、影院流派、播出平台、电影公司。数据来自 TMDB，点开进详情页找播放线。默认走 Rex 内置 TMDB 通道，无需填 Key；通道异常时可在设置里填自己的 TMDB API Key（themoviedb.org 免费申请）直连。',
    author: 'v7777',
    site: 'https://www.themoviedb.org',
    version: "0.1.0",
    requiredVersion: '0.0.7',
    contentType: 'video',
    iconurl: 'https://www.themoviedb.org/assets/2/v4/logos/v2/blue_square_2-d537fb228cf3ded904ef09b136fe3fec53a82f77a4b3b1d8f6a7a23a5c7a3b4c.svg',
    detailCacheDuration: 3600,
    globalParams: [
        {
            name: 'tmdbApiKey',
            title: 'TMDB API Key（可选）',
            type: 'input',
            description: '留空走 Rex 内置 TMDB 通道。通道异常时可填自己在 themoviedb.org 免费申请的 API Key（v3）直连',
            value: ''
        }
    ],
    modules: [
        {
            id: 'loadCarousel',
            title: '今日趋势',
            subtitle: '轮播大图',
            functionName: 'loadCarousel',
            cacheDuration: 3600,
            params: [
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'loadHot',
            title: '热门推荐',
            subtitle: '顶部菜单切换',
            functionName: 'loadHot',
            cacheDuration: 3600,
            params: [
                {
                    name: 'kind',
                    title: '类型',
                    type: 'enumeration',
                    value: 'trending',
                    enumOptions: [
                        {
                            title: '今日趋势',
                            value: 'trending'
                        },
                        {
                            title: '热门电影',
                            value: 'movie'
                        },
                        {
                            title: '热门剧集',
                            value: 'tv'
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
            id: 'loadPlatformRank',
            title: '口碑与热播',
            subtitle: '按平台看热播（国内平台为华语热播近似）',
            functionName: 'loadPlatformRank',
            cacheDuration: 3600,
            params: [
                {
                    name: 'platform',
                    title: '平台',
                    type: 'enumeration',
                    value: 'tmdb-movie',
                    enumOptions: n
                },
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'loadCalendar',
            title: '院线与剧集日历',
            subtitle: '顶部菜单切换',
            functionName: 'loadCalendar',
            cacheDuration: 3600,
            params: [
                {
                    name: 'kind',
                    title: '类型',
                    type: 'enumeration',
                    value: 'now',
                    enumOptions: [
                        {
                            title: '正在热映',
                            value: 'now'
                        },
                        {
                            title: '即将上映',
                            value: 'upcoming'
                        },
                        {
                            title: '今日播出',
                            value: 'today'
                        },
                        {
                            title: '本周开播',
                            value: 'week'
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
            id: 'loadCollections',
            title: '精选合集',
            subtitle: '顶部菜单切换合集',
            functionName: 'loadCollections',
            cacheDuration: 86400,
            params: [
                {
                    name: 'collection',
                    title: '合集',
                    type: 'enumeration',
                    value: 'top',
                    enumOptions: [
                        {
                            title: '影史高分',
                            value: 'top'
                        },
                        {
                            title: '奥斯卡佳片',
                            value: 'oscar'
                        },
                        {
                            title: '经典修复·老片',
                            value: 'classic'
                        },
                        {
                            title: '高分动画',
                            value: 'anime'
                        },
                        {
                            title: '悬疑烧脑',
                            value: 'mystery'
                        },
                        {
                            title: '治愈系',
                            value: 'healing'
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
            id: 'loadAnime',
            title: '每日放送·番剧与动画',
            subtitle: '动画剧集热度榜',
            functionName: 'loadAnime',
            cacheDuration: 3600,
            params: [
                {
                    name: 'kind',
                    title: '类型',
                    type: 'enumeration',
                    value: 'tv',
                    enumOptions: [
                        {
                            title: '番剧',
                            value: 'tv'
                        },
                        {
                            title: '动画电影',
                            value: 'movie'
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
            id: 'loadRegion',
            title: '地区口碑精选',
            subtitle: '按地区看高分剧集',
            functionName: 'loadRegion',
            cacheDuration: 86400,
            params: [
                {
                    name: 'region',
                    title: '地区',
                    type: 'enumeration',
                    value: 'zh',
                    enumOptions: [
                        {
                            title: '华语',
                            value: 'zh'
                        },
                        {
                            title: '日剧',
                            value: 'ja'
                        },
                        {
                            title: '韩剧',
                            value: 'ko'
                        },
                        {
                            title: '英剧',
                            value: 'en-GB'
                        },
                        {
                            title: '美剧',
                            value: 'en-US'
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
            id: 'loadClassics',
            title: '典藏片库',
            subtitle: '经典高分电影',
            functionName: 'loadClassics',
            cacheDuration: 86400,
            params: [
                {
                    name: 'era',
                    title: '年代',
                    type: 'enumeration',
                    value: 'all',
                    enumOptions: [
                        {
                            title: '全部经典',
                            value: 'all'
                        },
                        {
                            title: '90年代',
                            value: '1990'
                        },
                        {
                            title: '2000年代',
                            value: '2000'
                        },
                        {
                            title: '2010年代',
                            value: '2010'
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
            id: 'loadPeople',
            title: '本周焦点影人',
            subtitle: '趋势人物',
            functionName: 'loadPeople',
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
            id: 'loadGenres',
            title: '影院流派',
            subtitle: '按类型看电影',
            functionName: 'loadGenres',
            cacheDuration: 86400,
            params: [
                {
                    name: 'genre',
                    title: '类型',
                    type: 'enumeration',
                    value: '28',
                    enumOptions: [
                        {
                            title: '动作',
                            value: '28'
                        },
                        {
                            title: '喜剧',
                            value: '35'
                        },
                        {
                            title: '剧情',
                            value: '18'
                        },
                        {
                            title: '科幻',
                            value: '878'
                        },
                        {
                            title: '悬疑',
                            value: '9648'
                        },
                        {
                            title: '爱情',
                            value: '10749'
                        },
                        {
                            title: '动画',
                            value: '16'
                        },
                        {
                            title: '纪录片',
                            value: '99'
                        },
                        {
                            title: '恐怖',
                            value: '27'
                        },
                        {
                            title: '犯罪',
                            value: '80'
                        },
                        {
                            title: '战争',
                            value: '10752'
                        },
                        {
                            title: '西部',
                            value: '37'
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
            id: 'loadProviders',
            title: '播出平台',
            subtitle: '按平台看剧集（国内平台为华语热播近似）',
            functionName: 'loadProviders',
            cacheDuration: 3600,
            params: [
                {
                    name: 'platform',
                    title: '平台',
                    type: 'enumeration',
                    value: 'netflix',
                    enumOptions: n.filter((e)=>'tmdb-movie' !== e.value && 'tmdb-tv' !== e.value)
                },
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'loadCompanies',
            title: '电影公司',
            subtitle: '按制作公司看电影',
            functionName: 'loadCompanies',
            cacheDuration: 86400,
            params: [
                {
                    name: 'company',
                    title: '公司',
                    type: 'enumeration',
                    value: '174',
                    enumOptions: [
                        {
                            title: '华纳兄弟',
                            value: '174'
                        },
                        {
                            title: '迪士尼',
                            value: '2'
                        },
                        {
                            title: '环球影业',
                            value: '33'
                        },
                        {
                            title: '派拉蒙',
                            value: '4'
                        },
                        {
                            title: '20世纪影业',
                            value: '25'
                        },
                        {
                            title: '皮克斯',
                            value: '3'
                        },
                        {
                            title: '漫威影业',
                            value: '420'
                        },
                        {
                            title: 'A24',
                            value: '41077'
                        },
                        {
                            title: '吉卜力',
                            value: '10342'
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
            id: 'loadGenreList',
            title: '分类片单',
            subtitle: '从详情页分类点入',
            functionName: 'loadGenreList',
            cacheDuration: 86400,
            params: [
                {
                    name: 'genreId',
                    title: '分类ID',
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
            id: 'loadPersonWorks',
            title: '影人作品',
            subtitle: '从焦点影人点入',
            functionName: 'loadPersonWorks',
            cacheDuration: 86400,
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
            id: 'loadResource',
            title: '播放资源',
            functionName: 'loadResource',
            cacheDuration: 0,
            params: []
        }
    ],
    search: {
        id: 'search',
        title: '搜索影视',
        functionName: 'search',
        params: [
            {
                name: 'keyword',
                title: '关键词',
                type: 'input',
                value: ''
            }
        ]
    }
};
let l = 'https://image.tmdb.org/t/p', r = '';
function o(e) {
    let t = String(e && e.tmdbApiKey || '').trim();
    if (t) {
        r = t;
        try {
            Widget.storage.set('noctra:tmdbApiKey', t);
        } catch (e) {}
    } else if (!r) try {
        r = String(Widget.storage.get('noctra:tmdbApiKey') || '');
    } catch (e) {}
}
function u(e) {
    return t(function*(e, t = {}) {
        let n = i({
            language: 'zh-CN'
        }, t);
        return r ? (yield Widget.http.get(`https://api.themoviedb.org/3/${e}`, {
            params: a(i({}, n), {
                api_key: r
            })
        })).data : Widget.tmdb.get(e, {
            params: n
        });
    }).apply(this, arguments);
}
function p(e) {
    let t = parseInt(String(e && e.page || '1'), 10);
    return Number.isFinite(t) && t > 0 ? t : 1;
}
function d(e, t, i) {
    let a = e.media_type || t || (e.title ? 'movie' : 'tv'), n = e.title || e.name || '', r = e.release_date || e.first_air_date || '', o = r ? String(r).slice(0, 4) : '', u = 'number' == typeof e.vote_average ? e.vote_average : void 0, p = [];
    return i && p.push(`#${i}`), o && p.push(o), u && p.push(`★ ${u.toFixed(1)}`), p.push('movie' === a ? '电影' : '剧集'), {
        id: e.id,
        type: 'tmdb',
        title: n,
        subtitle: p.join(' · '),
        posterPath: e.poster_path ? `${l}/w500${e.poster_path}` : void 0,
        coverUrl: e.poster_path ? `${l}/w500${e.poster_path}` : void 0,
        backdropPath: e.backdrop_path ? `${l}/w780${e.backdrop_path}` : void 0,
        coverRatio: 0.667,
        rating: u,
        releaseDate: r || void 0,
        mediaType: a,
        description: e.overview || void 0,
        link: `https://rexnow.tv/tmdb?id=${e.id}&type=${a}`
    };
}
function s(e, t, i = !1) {
    return (e && e.results || []).filter((e)=>e && e.id && (e.title || e.name) && 'person' !== e.media_type).map((e, a)=>d(e, t, i ? a + 1 : void 0));
}
function c(e, a, n = !1) {
    return t(function*() {
        return s((yield u(`discover/${e}`, i({
            sort_by: 'popularity.desc'
        }, a))), e, n);
    })();
}
function m(e, i, a, n) {
    return t(function*() {
        return 'tmdb-movie' === e ? c('movie', {
            page: a
        }, n) : 'tmdb-tv' === e ? c('tv', {
            page: a
        }, n) : e.startsWith('cn-') ? function(e, i, a = !1) {
            return t(function*() {
                return c(e, {
                    page: i,
                    with_original_language: 'zh'
                }, a);
            })();
        }(i, a, n) : c(i, {
            page: a,
            with_watch_providers: e,
            watch_region: 'US'
        }, n);
    })();
}
function v(e) {
    let t = String(e.getMonth() + 1).padStart(2, '0'), i = String(e.getDate()).padStart(2, '0');
    return `${e.getFullYear()}-${t}-${i}`;
}
loadCarousel = (e)=>t(function*() {
        return o(e), s((yield u('trending/all/day', {
            page: p(e)
        }))).filter((e)=>e.backdropPath);
    })(), loadHot = (e)=>t(function*() {
        o(e);
        let t = String(e.kind || 'trending'), i = p(e);
        return 'movie' === t ? s((yield u('movie/popular', {
            page: i,
            region: 'CN'
        })), 'movie') : 'tv' === t ? s((yield u('tv/popular', {
            page: i
        })), 'tv') : s((yield u('trending/all/day', {
            page: i
        })));
    })(), loadPlatformRank = (e)=>t(function*() {
        return o(e), m(String(e.platform || 'tmdb-movie'), 'movie', p(e), !0);
    })(), loadCalendar = (e)=>t(function*() {
        o(e);
        let t = String(e.kind || 'now'), i = p(e);
        if ('upcoming' === t) return s((yield u('movie/upcoming', {
            page: i,
            region: 'CN'
        })), 'movie');
        if ('today' === t) return s((yield u('tv/airing_today', {
            page: i
        })), 'tv');
        if ('week' === t) {
            let e = new Date(), t = new Date(e.getTime() + 604800000);
            return c('tv', {
                page: i,
                'first_air_date.gte': v(e),
                'first_air_date.lte': v(t)
            });
        }
        return s((yield u('movie/now_playing', {
            page: i,
            region: 'CN'
        })), 'movie');
    })(), loadCollections = (e)=>t(function*() {
        o(e);
        let t = String(e.collection || 'top'), n = p(e), l = {
            page: n,
            sort_by: 'vote_average.desc',
            'vote_count.gte': 1000
        };
        return 'oscar' === t ? c('movie', a(i({}, l), {
            'vote_count.gte': 3000,
            'primary_release_date.lte': '2024-12-31'
        })) : 'classic' === t ? c('movie', a(i({}, l), {
            'primary_release_date.lte': '1999-12-31'
        })) : 'anime' === t ? c('movie', a(i({}, l), {
            with_genres: '16',
            'vote_count.gte': 500
        })) : 'mystery' === t ? c('movie', {
            page: n,
            with_genres: '9648',
            sort_by: 'popularity.desc'
        }) : 'healing' === t ? c('movie', {
            page: n,
            with_genres: '10751,35',
            sort_by: 'vote_average.desc',
            'vote_count.gte': 500
        }) : c('movie', l);
    })(), loadAnime = (e)=>t(function*() {
        return o(e), c('movie' === String(e.kind || 'tv') ? 'movie' : 'tv', {
            page: p(e),
            with_genres: '16'
        });
    })(), loadRegion = (e)=>t(function*() {
        o(e);
        let t = String(e.region || 'zh'), n = {
            page: p(e),
            sort_by: 'vote_average.desc',
            'vote_count.gte': 200
        };
        return 'en-GB' === t ? c('tv', a(i({}, n), {
            with_original_language: 'en',
            with_origin_country: 'GB'
        })) : 'en-US' === t ? c('tv', a(i({}, n), {
            with_original_language: 'en',
            with_origin_country: 'US'
        })) : c('tv', a(i({}, n), {
            with_original_language: t
        }));
    })(), loadClassics = (e)=>t(function*() {
        o(e);
        let t = String(e.era || 'all'), i = {
            page: p(e),
            sort_by: 'vote_average.desc',
            'vote_count.gte': 2000
        };
        return 'all' !== t && (i['primary_release_date.gte'] = `${t}-01-01`, i['primary_release_date.lte'] = `${parseInt(t, 10) + 9}-12-31`), c('movie', i);
    })(), loadPeople = (e)=>t(function*() {
        o(e);
        let t = yield u('trending/person/week', {
            page: p(e)
        });
        return (t && t.results || []).filter((e)=>e && e.id && e.name).map((e)=>({
                id: e.id,
                type: 'person',
                title: e.name,
                subtitle: e.known_for_department || void 0,
                avatar: e.profile_path ? `${l}/w500${e.profile_path}` : void 0,
                posterPath: e.profile_path ? `${l}/w500${e.profile_path}` : void 0,
                coverUrl: e.profile_path ? `${l}/w500${e.profile_path}` : void 0,
                coverRatio: 0.667,
                mediaType: 'person',
                link: `noctra-person:${e.id}`
            }));
    })(), loadGenres = (e)=>t(function*() {
        return o(e), c('movie', {
            page: p(e),
            with_genres: String(e.genre || '28')
        });
    })(), loadProviders = (e)=>t(function*() {
        return o(e), m(String(e.platform || '8'), 'tv', p(e), !1);
    })(), loadCompanies = (e)=>t(function*() {
        return o(e), c('movie', {
            page: p(e),
            with_companies: String(e.company || '174')
        });
    })(), loadGenreList = (e)=>t(function*() {
        o(e);
        let t = String(e.genreId || '').trim();
        return /^\d+$/.test(t) ? c('movie', {
            page: p(e),
            with_genres: t
        }) : [];
    })(), loadPersonWorks = (e)=>t(function*() {
        o(e);
        let t = String(e.peopleId || '').trim();
        if (!/^\d+$/.test(t)) return [];
        let i = yield u(`person/${t}/combined_credits`);
        return (i && i.cast || []).filter((e)=>e && e.id && (e.title || e.name)).sort((e, t)=>(t.popularity || 0) - (e.popularity || 0)).slice(0, 40).map((e)=>d(e));
    })(), search = (e)=>t(function*() {
        o(e);
        let t = String(e.keyword || '').trim();
        return t ? s((yield u('search/multi', {
            query: t,
            page: 1,
            include_adult: !1
        }))) : [];
    })(), loadDetail = (e)=>t(function*() {
        o({});
        let t = String(e || ''), i = t.match(/^noctra-person:(\d+)$/);
        if (i) return yield loadPersonWorks({
            peopleId: i[1]
        });
        let a = t.match(/id=(\d+).*type=(movie|tv)/) || t.match(/^(movie|tv)[:.](\d+)$/);
        if (!a) return [];
        let n = a[1].length && /^\d+$/.test(a[1]) ? a[1] : a[2], l = /^\d+$/.test(a[1]) ? a[2] : a[1], r = yield u(`${l}/${n}`);
        if (!r || !r.id) return [];
        let p = d(r, l);
        return p.genreItems = (r.genres || []).map((e)=>({
                id: String(e.id),
                title: e.name
            })), [
            p
        ];
    })(), loadResource = ()=>t(function*() {
        return [];
    })();
