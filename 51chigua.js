function e(e, t, i, l, r, n, a) {
    try {
        var c = e[n](a), o = c.value;
    } catch (e) {
        i(e);
        return;
    }
    c.done ? t(o) : Promise.resolve(o).then(l, r);
}
function t(t) {
    return function() {
        var i = this, l = arguments;
        return new Promise(function(r, n) {
            var a = t.apply(i, l);
            function c(t) {
                e(a, r, n, c, o, "next", t);
            }
            function o(t) {
                e(a, r, n, c, o, "throw", t);
            }
            c(void 0);
        });
    };
}
function i(e) {
    for(var t = 1; t < arguments.length; t++){
        var i = null != arguments[t] ? arguments[t] : {}, l = Object.keys(i);
        "function" == typeof Object.getOwnPropertySymbols && (l = l.concat(Object.getOwnPropertySymbols(i).filter(function(e) {
            return Object.getOwnPropertyDescriptor(i, e).enumerable;
        }))), l.forEach(function(t) {
            var l;
            l = i[t], t in e ? Object.defineProperty(e, t, {
                value: l,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = l;
        });
    }
    return e;
}
function l(e, t) {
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
WidgetMetadata = {
    id: 'v7777-51chigua',
    title: '51吃瓜',
    description: '51吃瓜：最新发布、每日大赛、网黄合集、热门大瓜、必看大瓜、成人视频、国产视频、探花精选、学生校园、网红黑料、明星爆料等频道，全站分类与全局搜索，多视频帖子自动拆集。按 Rex 最新模块规范（0.0.7 内核）编写。站方封面是加密图：把你为 51吃瓜部署的封面解密 Worker 根地址填进本模块设置的「封面解密代理」，封面与剧照才会显示（与官方模块共用同一个 Worker 即可）；不填不影响播放。线路失效时可在设置里更换「站点地址」。',
    author: 'v7777',
    site: 'https://51cg1.com',
    version: "0.2.1",
    requiredVersion: '0.0.7',
    contentType: 'video',
    iconurl: 'https://51cg1.com/usr/themes/Mirages/images/logo-1.png',
    detailCacheDuration: 60,
    globalParams: [
        {
            name: 'baseUrl',
            title: '站点地址',
            type: 'input',
            description: '51吃瓜线路地址，只填根地址。当前线路失效时可换站方最新地址（如国内线路 https://51cge34.com 或永久域名 https://chigua.com）',
            value: 'https://51cg1.com'
        },
        {
            name: 'coverRelay',
            title: '封面解密代理',
            type: 'input',
            description: '你部署的 51吃瓜封面解密 Worker 根地址（与官方模块里填的是同一个），只填根地址，模块自己拼 /?url=。站方封面是加密图，不填则封面不显示，播放不受影响',
            value: ''
        }
    ],
    modules: [
        {
            id: 'loadLatest',
            title: '最新发布',
            subtitle: '站点首页最新帖子',
            functionName: 'loadLatest',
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
            id: 'loadOverview',
            title: '总览',
            subtitle: '全部帖子，栏目页顶部可按分类筛选',
            functionName: 'loadOverview',
            cacheDuration: 600,
            params: [
                {
                    name: 'category',
                    title: '分类',
                    type: 'enumeration',
                    description: '栏目页顶部分类筛选；全部 = 站点最新发布',
                    value: '',
                    enumOptions: [
                        {
                            title: '全部',
                            value: ''
                        },
                        {
                            title: '今日吃瓜',
                            value: 'wpcz'
                        },
                        {
                            title: 'AI成人短剧',
                            value: 'cbdj'
                        },
                        {
                            title: '每日大赛',
                            value: 'mrds'
                        },
                        {
                            title: '网黄合集',
                            value: 'whhj'
                        },
                        {
                            title: '吃瓜榜单',
                            value: 'mrdg'
                        },
                        {
                            title: '瓜友点播',
                            value: 'qghj'
                        },
                        {
                            title: '热门大瓜',
                            value: 'rdsj'
                        },
                        {
                            title: '必看大瓜',
                            value: 'bkdg'
                        },
                        {
                            title: '成人视频',
                            value: 'ysyl'
                        },
                        {
                            title: '伦理道德',
                            value: 'lldd'
                        },
                        {
                            title: '国产视频',
                            value: 'gcjq'
                        },
                        {
                            title: '探花精选',
                            value: 'thjx'
                        },
                        {
                            title: '学生校园',
                            value: 'xsxy'
                        },
                        {
                            title: '网红黑料',
                            value: 'whhl'
                        },
                        {
                            title: '骚男骚女',
                            value: 'snsn'
                        },
                        {
                            title: '明星爆料',
                            value: 'whmx'
                        },
                        {
                            title: '海外吃瓜',
                            value: 'hwcg'
                        },
                        {
                            title: '人人吃瓜',
                            value: 'rrcg'
                        },
                        {
                            title: '领导干部',
                            value: 'ldcg'
                        },
                        {
                            title: '软萌甜妹',
                            value: 'jpll'
                        },
                        {
                            title: '竞技吃瓜',
                            value: 'sjb'
                        },
                        {
                            title: '吃瓜看戏',
                            value: 'qubk'
                        },
                        {
                            title: '擦边撩骚',
                            value: 'dcbq'
                        },
                        {
                            title: '性爱技巧',
                            value: 'zzs'
                        },
                        {
                            title: '吃瓜新闻',
                            value: 'cgxw'
                        },
                        {
                            title: '51原创短剧',
                            value: '51djc'
                        },
                        {
                            title: '原创博主',
                            value: 'yczq'
                        },
                        {
                            title: '往期活动',
                            value: '51hd'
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
            title: '分类/标签片单',
            subtitle: '某个分类或标签下的帖子（从详情页标签点入）',
            functionName: 'loadGenreList',
            cacheDuration: 1800,
            params: [
                {
                    name: 'genreId',
                    title: '分类 ID',
                    type: 'input',
                    description: '客户端从详情页分类/标签注入；分类为英文 slug，标签为 tag:<标签名>'
                },
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'loadAllCategories',
            title: '全部分类',
            subtitle: '站内全部分类入口',
            functionName: 'loadAllCategories',
            cacheDuration: 86400,
            params: []
        },
        {
            id: 'loadCarousel',
            title: '精选轮播',
            subtitle: '首页顶部轮播图（最新/每日大赛/热门大瓜混编）',
            functionName: 'loadCarousel',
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
            id: 'cg_latest',
            title: '最新发布',
            subtitle: '站点首页最新帖子（首页栏目）',
            functionName: 'cg_latest',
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
            id: 'cg_wpcz',
            title: '今日吃瓜',
            subtitle: '今日吃瓜（首页栏目）',
            functionName: 'cg_wpcz',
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
            id: 'cg_cbdj',
            title: 'AI成人短剧',
            subtitle: 'AI成人短剧（首页栏目）',
            functionName: 'cg_cbdj',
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
            id: 'cg_mrds',
            title: '每日大赛',
            subtitle: '每日大赛（首页栏目）',
            functionName: 'cg_mrds',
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
            id: 'cg_whhj',
            title: '网黄合集',
            subtitle: '网黄合集（首页栏目）',
            functionName: 'cg_whhj',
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
            id: 'cg_rdsg',
            title: '热门大瓜',
            subtitle: '热门大瓜（首页栏目）',
            functionName: 'cg_rdsg',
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
            id: 'cg_bkdg',
            title: '必看大瓜',
            subtitle: '必看大瓜（首页栏目）',
            functionName: 'cg_bkdg',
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
            id: 'cg_ysyl',
            title: '成人视频',
            subtitle: '成人视频（首页栏目）',
            functionName: 'cg_ysyl',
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
            id: 'cg_gcjq',
            title: '国产视频',
            subtitle: '国产视频（首页栏目）',
            functionName: 'cg_gcjq',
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
            id: 'cg_thjx',
            title: '探花精选',
            subtitle: '探花精选（首页栏目）',
            functionName: 'cg_thjx',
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
            id: 'cg_xsxy',
            title: '学生校园',
            subtitle: '学生校园（首页栏目）',
            functionName: 'cg_xsxy',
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
            id: 'cg_whhl',
            title: '网红黑料',
            subtitle: '网红黑料（首页栏目）',
            functionName: 'cg_whhl',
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
            id: 'cg_whmx',
            title: '明星爆料',
            subtitle: '明星爆料（首页栏目）',
            functionName: 'cg_whmx',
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
    ],
    search: {
        id: 'search',
        title: '51吃瓜搜索',
        functionName: 'search',
        params: [
            {
                name: 'keyword',
                title: '关键词',
                type: 'input',
                description: '如 反差',
                value: ''
            },
            {
                name: 'page',
                title: '页码',
                type: 'page'
            }
        ]
    }
};
let r = '[51chigua]', n = 'https://51cg1.com', a = new Set([
    '187826',
    '144493'
]), c = [
    [
        'wpcz',
        '今日吃瓜'
    ],
    [
        'cbdj',
        'AI成人短剧'
    ],
    [
        'mrds',
        '每日大赛'
    ],
    [
        'whhj',
        '网黄合集'
    ],
    [
        'mrdg',
        '吃瓜榜单'
    ],
    [
        'qghj',
        '瓜友点播'
    ],
    [
        'rdsj',
        '热门大瓜'
    ],
    [
        'bkdg',
        '必看大瓜'
    ],
    [
        'ysyl',
        '成人视频'
    ],
    [
        'lldd',
        '伦理道德'
    ],
    [
        'gcjq',
        '国产视频'
    ],
    [
        'thjx',
        '探花精选'
    ],
    [
        'xsxy',
        '学生校园'
    ],
    [
        'whhl',
        '网红黑料'
    ],
    [
        'snsn',
        '骚男骚女'
    ],
    [
        'whmx',
        '明星爆料'
    ],
    [
        'hwcg',
        '海外吃瓜'
    ],
    [
        'rrcg',
        '人人吃瓜'
    ],
    [
        'ldcg',
        '领导干部'
    ],
    [
        'jpll',
        '软萌甜妹'
    ],
    [
        'sjb',
        '竞技吃瓜'
    ],
    [
        'qubk',
        '吃瓜看戏'
    ],
    [
        'dcbq',
        '擦边撩骚'
    ],
    [
        'zzs',
        '性爱技巧'
    ],
    [
        'cgxw',
        '吃瓜新闻'
    ],
    [
        '51djc',
        '51原创短剧'
    ],
    [
        'yczq',
        '原创博主'
    ],
    [
        '51hd',
        '往期活动'
    ]
];
function o(e) {
    let t = String(e || '').trim().replace(/\/+$/, '');
    return /^https?:\/\//i.test(t) ? t : n;
}
function u(e) {
    return String(e || '').trim().replace(/\/+$/, '');
}
function s() {
    let e = n, t = '';
    try {
        e = o(String(Widget.storage.get('cg:baseUrl') || n)), t = u(String(Widget.storage.get('cg:coverRelay') || ''));
    } catch (e) {}
    return {
        base: e,
        relay: t
    };
}
function g(e) {
    let t = s(), i = (null == e ? void 0 : e.baseUrl) ? o(e.baseUrl) : t.base, l = (null == e ? void 0 : e.coverRelay) !== void 0 && (null == e ? void 0 : e.coverRelay) !== null ? u(e.coverRelay) : t.relay;
    try {
        Widget.storage.set('cg:baseUrl', i), Widget.storage.set('cg:coverRelay', l);
    } catch (e) {}
    return {
        base: i,
        relay: l
    };
}
function d(e, t) {
    let i = String(e || '').trim();
    return i ? t ? `${t}/?url=${encodeURIComponent(i)}` : i : '';
}
function p(e, i) {
    return t(function*() {
        let t = yield Widget.http.get(e, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
                Referer: `${i}/`,
                Accept: 'text/html,application/xhtml+xml,*/*'
            }
        }), l = 'number' == typeof (null == t ? void 0 : t.statusCode) ? t.statusCode : 200;
        if (l >= 400) throw Error(`HTTP ${l}: ${e}`);
        let r = null == t ? void 0 : t.data;
        return 'string' == typeof r ? r : null == r ? '' : String(r);
    })();
}
function m(e) {
    return String(e || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#58;/g, ':').replace(/\s+/g, ' ').trim();
}
function h(e) {
    let t, i = [], l = new Set(), r = /id="post-card-(\d+)"/g;
    for(; null !== (t = r.exec(e));){
        let r = t[1];
        if (l.has(r) || a.has(r)) continue;
        let n = e.slice(t.index, t.index + 3200), c = /post-card-title[^>]*>([\s\S]*?)<\/h2>/.exec(n), o = c ? m(c[1]) : '';
        if (!o) continue;
        let u = /(?:x|z)-bg-loader-url="(https?:\/\/[^"]+)"/.exec(n), s = u ? u[1] : '', g = /datetime="(\d{4}-\d{2}-\d{2})/.exec(n), d = /itemprop="commentCount"[^>]*>([\d,]+)</.exec(n);
        if (l.add(r), i.push({
            id: r,
            title: o,
            cover: s,
            date: g ? g[1] : '',
            comments: d ? d[1] : ''
        }), s) try {
            Widget.storage.set(`cover:${r}`, s);
        } catch (e) {}
    }
    return i;
}
function f(e, t) {
    let r = d(e.cover, t), n = [];
    return e.date && n.push(e.date), e.comments && n.push(`${e.comments} 评论`), l(i({
        id: e.id,
        type: 'detail',
        title: e.title,
        link: `cg51:${e.id}`
    }, r ? {
        posterPath: r,
        coverUrl: r,
        backdropPath: r,
        coverRatio: 1.78
    } : {}), {
        mediaType: 'movie',
        subtitle: n.join(' · ') || void 0
    });
}
function y(e) {
    let t = parseInt(String((null == e ? void 0 : e.page) || '1'), 10);
    return Number.isFinite(t) && t > 0 ? t : 1;
}
function v(e, i, l) {
    return t(function*() {
        try {
            let t = yield p(e, i);
            return h(t).map((e)=>f(e, l));
        } catch (t) {
            return console.log(`${r} 列表抓取失败 ${e}: ${(null == t ? void 0 : t.message) || t}`), [];
        }
    })();
}
function b(e, t) {
    return t <= 1 ? `${e}/` : `${e}/page/${t}/`;
}
function $(e, t, i) {
    return i <= 1 ? `${e}/category/${t}/` : `${e}/category/${t}/${i}/`;
}
function x(e, t, i) {
    let l = encodeURIComponent(t);
    return i <= 1 ? `${e}/search/${l}/` : `${e}/search/${l}/${i}/`;
}
function j(e, i) {
    return t(function*() {
        let { base: t, relay: l } = g(e || {});
        return v($(t, i, y(e || {})), t, l);
    })();
}
function w(e) {
    let t = [], i = "data-config='", l = 0;
    for(;;){
        let n = e.indexOf(i, l);
        if (n < 0) break;
        let a = n + i.length, c = 0, o = !1, u = !1, s = -1;
        for(; a < e.length; a++){
            let t = e[a];
            if (o) u ? u = !1 : '\\' === t ? u = !0 : '"' === t && (o = !1);
            else if ('"' === t) o = !0;
            else if ('{' === t) c++;
            else if ('}' === t && 0 == --c) {
                s = a;
                break;
            }
        }
        if (s < 0) break;
        let g = e.slice(n + i.length, s + 1);
        l = s + 1;
        try {
            var r;
            let e = JSON.parse(g.replace(/\\\//g, '/')), i = null == e || null == (r = e.video) ? void 0 : r.url;
            'string' == typeof i && i.includes('.m3u8') && t.push(i);
        } catch (e) {}
    }
    return t;
}
function _(e, t) {
    if (t.length) try {
        Widget.storage.set(`play:${e}`, JSON.stringify({
            t: Date.now(),
            urls: t
        }));
    } catch (e) {}
}
loadLatest = (e)=>t(function*() {
        let { base: t, relay: i } = g(e || {});
        return v(b(t, y(e || {})), t, i);
    })(), cg_latest = (e)=>t(function*() {
        return loadLatest(e);
    })(), loadOverview = (e)=>t(function*() {
        let { base: t, relay: i } = g(e || {}), l = String((null == e ? void 0 : e.category) || '').trim(), n = y(e || {});
        return l ? /^[a-z0-9]+$/.test(l) ? v($(t, l, n), t, i) : (console.log(`${r} loadOverview 未知分类: ${l}`), []) : v(b(t, n), t, i);
    })(), cg_wpcz = (e)=>t(function*() {
        return j(e, 'wpcz');
    })(), cg_cbdj = (e)=>t(function*() {
        return j(e, 'cbdj');
    })(), cg_mrds = (e)=>t(function*() {
        return j(e, 'mrds');
    })(), cg_whhj = (e)=>t(function*() {
        return j(e, 'whhj');
    })(), cg_rdsg = (e)=>t(function*() {
        return j(e, 'rdsj');
    })(), cg_bkdg = (e)=>t(function*() {
        return j(e, 'bkdg');
    })(), cg_ysyl = (e)=>t(function*() {
        return j(e, 'ysyl');
    })(), cg_gcjq = (e)=>t(function*() {
        return j(e, 'gcjq');
    })(), cg_thjx = (e)=>t(function*() {
        return j(e, 'thjx');
    })(), cg_xsxy = (e)=>t(function*() {
        return j(e, 'xsxy');
    })(), cg_whhl = (e)=>t(function*() {
        return j(e, 'whhl');
    })(), cg_whmx = (e)=>t(function*() {
        return j(e, 'whmx');
    })(), loadGenreList = (e)=>t(function*() {
        let { base: t, relay: i } = g(e || {}), l = String((null == e ? void 0 : e.genreId) || '').trim(), n = y(e || {});
        return l ? l.startsWith('tag:') ? v(x(t, l.slice(4), n), t, i) : /^[a-z0-9]+$/.test(l) ? v($(t, l, n), t, i) : (console.log(`${r} loadGenreList 未知 genreId: ${l}`), []) : (console.log(`${r} loadGenreList 无 genreId`), []);
    })(), loadAllCategories = (e)=>t(function*() {
        return g(e || {}), c.map(([e, t])=>({
                id: e,
                type: 'detail',
                mediaType: 'genre',
                title: t,
                link: e
            }));
    })(), loadCarousel = (e)=>t(function*() {
        let { base: t, relay: i } = g(e || {}), l = [
            [
                '最新发布',
                b(t, 1)
            ],
            [
                '每日大赛',
                $(t, 'mrds', 1)
            ],
            [
                '热门大瓜',
                $(t, 'rdsj', 1)
            ]
        ], n = [];
        for (let [, e] of l)try {
            let i = yield p(e, t);
            n.push(h(i));
        } catch (t) {
            console.log(`${r} loadCarousel 抓取失败 ${e}: ${(null == t ? void 0 : t.message) || t}`), n.push([]);
        }
        let a = [], c = new Set(), o = 0;
        for(; a.length < 10;){
            let e = !1;
            for(let t = 0; t < l.length; t++){
                let r = n[t][o];
                if (!r || (e = !0, c.has(r.id))) continue;
                c.add(r.id);
                let u = f(r, i);
                if (u.subtitle = l[t][0], u.description = r.title, a.push(u), a.length >= 10) break;
            }
            if (!e) break;
            o++;
        }
        return a;
    })(), search = (e)=>t(function*() {
        let { base: t, relay: i } = g(e || {}), l = String((null == e ? void 0 : e.keyword) || (null == e ? void 0 : e.title) || (null == e ? void 0 : e.query) || '').trim();
        return l ? v(x(t, l, y(e || {})), t, i) : [];
    })();
let k = [
    '最新地址',
    '永久',
    '海外',
    '邮箱',
    '播放异常',
    '交流群',
    '回家的路',
    '商务合作'
];
loadDetail = (e)=>t(function*() {
        var t;
        let n, a = String(e || ''), c = /^(?:cg51:)?(\d+)$/.exec(a.trim()), { base: o, relay: u } = s();
        if (!c) return console.log(`${r} loadDetail 非本站 link，沉默: ${a.slice(0, 60)}`), [];
        let g = c[1], y = '';
        try {
            y = String(Widget.storage.get(`cover:${g}`) || '');
        } catch (e) {}
        let v = '';
        try {
            v = yield p(`${o}/archives/${g}/`, o);
        } catch (t) {
            console.log(`${r} loadDetail ${g} 取页失败: ${(null == t ? void 0 : t.message) || t}`);
            let e = d(y, u);
            return l(i({
                id: g,
                type: 'detail',
                title: `帖子 ${g}`,
                link: `cg51:${g}`
            }, e ? {
                posterPath: e,
                coverUrl: e,
                backdropPath: e,
                coverRatio: 1.78
            } : {}), {
                mediaType: 'movie',
                description: '详情页这次没打开，但播放不依赖详情——直接点播放即可。若反复失败，可能是线路域名已变更，去模块设置里换最新「站点地址」。'
            });
        }
        let b = /<h1 class="post-title[^"]*"[^>]*>([\s\S]*?)<\/h1>/.exec(v) || /itemprop="headline" content="([^"]+)"/.exec(v) || /<title>([^<]+)<\/title>/.exec(v), $ = b ? m(b[1]).replace(/\s*\|\s*51吃瓜网.*$/, '').trim() : `帖子 ${g}`, x = /itemprop="image" content="(https?:\/\/[^"]+)"/.exec(v), j = d(x ? x[1] : y, u), O = (t = v, (n = /data-video_tag_name="([^"]*)"/.exec(t)) ? n[1].split(',').map((e)=>e.trim()).filter((e)=>e && '51吃瓜' !== e && '51吃瓜网' !== e) : []), S = w(v);
        _(g, S);
        let D = (function(e) {
            let t, i = e.indexOf('post-content'), l = i >= 0 ? e.slice(i) : e, r = [], n = /(?:x|z)-image-loader-url="(https?:\/\/[^"]+)"/g;
            for(; null !== (t = n.exec(l));){
                let e = t[1];
                if (!e.includes('/common/') && (r.includes(e) || r.push(e), r.length >= 12)) break;
            }
            return r;
        })(v).map((e)=>d(e, u)), P = S.length > 1 ? S.map((e, t)=>l(i({
                id: `${g}:${t}`,
                type: 'detail',
                title: `第${t + 1}集`,
                link: `cg51:${g}:${t}`
            }, j ? {
                posterPath: j,
                coverUrl: j,
                backdropPath: j,
                coverRatio: 1.78
            } : {}), {
                mediaType: 'movie',
                season: 1,
                episode: t + 1
            })) : [], N = h(v).filter((e)=>e.id !== g).slice(0, 10).map((e)=>f(e, u));
        return i(l(i({
            id: g,
            type: 'detail',
            title: $,
            link: `cg51:${g}`
        }, j ? {
            posterPath: j,
            coverUrl: j,
            backdropPath: j,
            coverRatio: 1.78
        } : {}), {
            mediaType: P.length > 1 ? 'tv' : 'movie',
            description: function(e, t) {
                let i = e.indexOf('post-content'), l = i >= 0 ? e.slice(i, i + 120000) : '', r = m(l = l.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<a[^>]*tjtagmanager[^>]*>[\s\S]*?<\/a>/g, ' ').replace(/<div[^>]*txt-apps[^>]*>[\s\S]*?<\/div>/g, ' '));
                for(let e = 0; e < 6; e++){
                    let e = r.slice(0, 120);
                    if (!k.some((t)=>e.includes(t))) break;
                    let t = r.indexOf('。', 40);
                    if (t < 0) break;
                    r = r.slice(t + 1).trim();
                }
                r.length > 380 && (r = `${r.slice(0, 380)}…`);
                let n = [];
                return r && n.push(r), t.length && n.push(`标签：${t.join(' / ')}`), n.join('\n');
            }(v, O) || void 0,
            genreItems: O.slice(0, 8).map((e)=>({
                    id: `tag:${e}`,
                    title: e,
                    link: `tag:${e}`
                }))
        }), P.length ? {
            episodeItems: P
        } : {}, D.length ? {
            backdropPaths: D
        } : {}, N.length ? {
            relatedItems: N
        } : {});
    })(), loadResource = (e)=>t(function*() {
        let { base: t } = s(), i = String((null == e ? void 0 : e.link) || ''), l = String((null == e ? void 0 : e.id) || ''), n = /^cg51:(\d+)(?::(\d+))?$/.exec(i.trim());
        if (n || (n = /^cg51:(\d+)(?::(\d+))?$/.exec(l.trim())), n || (n = /^(\d+):(\d+)$/.exec(l.trim())), !n) return console.log(`${r} loadResource 非本站 id/link，沉默: ${(i || l).slice(0, 60)}`), [];
        let a = n[1], c = n[2] ? parseInt(n[2], 10) : 0, o = function(e) {
            try {
                let t = String(Widget.storage.get(`play:${e}`) || '');
                if (!t) return null;
                let i = JSON.parse(t);
                if (!i || 'number' != typeof i.t || !Array.isArray(i.urls) || Date.now() - i.t > 300000) return null;
                return i.urls.filter((e)=>'string' == typeof e && e.includes('.m3u8'));
            } catch (e) {
                return null;
            }
        }(a);
        if (!o) {
            let e = '';
            try {
                e = yield p(`${t}/archives/${a}/`, t);
            } catch (e) {
                return console.log(`${r} loadResource ${a} 取详情失败: ${(null == e ? void 0 : e.message) || e}`), [];
            }
            _(a, o = w(e));
        }
        let u = o[c] || '';
        return u ? [
            {
                name: '默认线路',
                description: '站方播放器直链（HLS）',
                url: u
            }
        ] : (console.log(`${r} loadResource ${a} 第${c + 1}集无播放地址（共 ${o.length} 集）`), []);
    })();
