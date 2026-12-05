function e(e, t, r, i, n, l, a) {
    try {
        var c = e[l](a), o = c.value;
    } catch (e) {
        r(e);
        return;
    }
    c.done ? t(o) : Promise.resolve(o).then(i, n);
}
function t(t) {
    return function() {
        var r = this, i = arguments;
        return new Promise(function(n, l) {
            var a = t.apply(r, i);
            function c(t) {
                e(a, n, l, c, o, "next", t);
            }
            function o(t) {
                e(a, n, l, c, o, "throw", t);
            }
            c(void 0);
        });
    };
}
function r(e) {
    for(var t = 1; t < arguments.length; t++){
        var r = null != arguments[t] ? arguments[t] : {}, i = Object.keys(r);
        "function" == typeof Object.getOwnPropertySymbols && (i = i.concat(Object.getOwnPropertySymbols(r).filter(function(e) {
            return Object.getOwnPropertyDescriptor(r, e).enumerable;
        }))), i.forEach(function(t) {
            var i;
            i = r[t], t in e ? Object.defineProperty(e, t, {
                value: i,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = i;
        });
    }
    return e;
}
function i(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            t.push.apply(t, r);
        }
        return t;
    })(Object(t)).forEach(function(r) {
        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    }), e;
}
WidgetMetadata = {
    id: 'v7777-51chigua',
    title: '51吃瓜',
    description: '51吃瓜：最新发布、每日大赛、网黄合集、热门大瓜、必看大瓜、成人视频、国产视频、探花精选、学生校园、网红黑料、明星爆料等频道，全站分类与全局搜索，多视频帖子自动拆集。按 Rex 最新模块规范（0.0.7 内核）编写。站方封面是加密图：把你为 51吃瓜部署的封面解密 Worker 根地址填进本模块设置的「封面解密代理」，封面与剧照才会显示（与官方模块共用同一个 Worker 即可）；不填不影响播放。线路失效时可在设置里更换「站点地址」。',
    author: 'v7777',
    site: 'https://51cg1.com',
    version: "0.1.2",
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
let n = '[51chigua]', l = 'https://51cg1.com', a = new Set([
    '187826',
    '144493'
]), c = [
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
    return /^https?:\/\//i.test(t) ? t : l;
}
function s(e) {
    return String(e || '').trim().replace(/\/+$/, '');
}
function u() {
    let e = l, t = '';
    try {
        e = o(String(Widget.storage.get('cg:baseUrl') || l)), t = s(String(Widget.storage.get('cg:coverRelay') || ''));
    } catch (e) {}
    return {
        base: e,
        relay: t
    };
}
function g(e) {
    let t = u(), r = (null == e ? void 0 : e.baseUrl) ? o(e.baseUrl) : t.base, i = (null == e ? void 0 : e.coverRelay) !== void 0 && (null == e ? void 0 : e.coverRelay) !== null ? s(e.coverRelay) : t.relay;
    try {
        Widget.storage.set('cg:baseUrl', r), Widget.storage.set('cg:coverRelay', i);
    } catch (e) {}
    return {
        base: r,
        relay: i
    };
}
function d(e, t) {
    let r = String(e || '').trim();
    return r ? t ? `${t}/?url=${encodeURIComponent(r)}` : r : '';
}
function p(e, r) {
    return t(function*() {
        let t = yield Widget.http.get(e, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
                Referer: `${r}/`,
                Accept: 'text/html,application/xhtml+xml,*/*'
            }
        }), i = 'number' == typeof (null == t ? void 0 : t.statusCode) ? t.statusCode : 200;
        if (i >= 400) throw Error(`HTTP ${i}: ${e}`);
        let n = null == t ? void 0 : t.data;
        return 'string' == typeof n ? n : null == n ? '' : String(n);
    })();
}
function m(e) {
    return String(e || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#58;/g, ':').replace(/\s+/g, ' ').trim();
}
function h(e) {
    let t, r = [], i = new Set(), n = /id="post-card-(\d+)"/g;
    for(; null !== (t = n.exec(e));){
        let n = t[1];
        if (i.has(n) || a.has(n)) continue;
        let l = e.slice(t.index, t.index + 3200), c = /post-card-title[^>]*>([\s\S]*?)<\/h2>/.exec(l), o = c ? m(c[1]) : '';
        if (!o) continue;
        let s = /(?:x|z)-bg-loader-url="(https?:\/\/[^"]+)"/.exec(l), u = s ? s[1] : '', g = /datetime="(\d{4}-\d{2}-\d{2})/.exec(l), d = /itemprop="commentCount"[^>]*>([\d,]+)</.exec(l);
        if (i.add(n), r.push({
            id: n,
            title: o,
            cover: u,
            date: g ? g[1] : '',
            comments: d ? d[1] : ''
        }), u) try {
            Widget.storage.set(`cover:${n}`, u);
        } catch (e) {}
    }
    return r;
}
function f(e, t) {
    let n = d(e.cover, t), l = [];
    return e.date && l.push(e.date), e.comments && l.push(`${e.comments} 评论`), i(r({
        id: e.id,
        type: 'detail',
        title: e.title,
        link: `cg51:${e.id}`
    }, n ? {
        posterPath: n,
        coverUrl: n,
        backdropPath: n,
        coverRatio: 1.78
    } : {}), {
        mediaType: 'movie',
        subtitle: l.join(' · ') || void 0
    });
}
function y(e) {
    let t = parseInt(String((null == e ? void 0 : e.page) || '1'), 10);
    return Number.isFinite(t) && t > 0 ? t : 1;
}
function b(e, r, i) {
    return t(function*() {
        try {
            let t = yield p(e, r);
            return h(t).map((e)=>f(e, i));
        } catch (t) {
            return console.log(`${n} 列表抓取失败 ${e}: ${(null == t ? void 0 : t.message) || t}`), [];
        }
    })();
}
function $(e, t) {
    return t <= 1 ? `${e}/` : `${e}/page/${t}/`;
}
function v(e, t, r) {
    return r <= 1 ? `${e}/category/${t}/` : `${e}/category/${t}/${r}/`;
}
function x(e, t, r) {
    let i = encodeURIComponent(t);
    return r <= 1 ? `${e}/search/${i}/` : `${e}/search/${i}/${r}/`;
}
function j(e, r) {
    return t(function*() {
        let { base: t, relay: i } = g(e || {});
        return b(v(t, r, y(e || {})), t, i);
    })();
}
function k(e) {
    let t = [], r = "data-config='", i = 0;
    for(;;){
        let l = e.indexOf(r, i);
        if (l < 0) break;
        let a = l + r.length, c = 0, o = !1, s = !1, u = -1;
        for(; a < e.length; a++){
            let t = e[a];
            if (o) s ? s = !1 : '\\' === t ? s = !0 : '"' === t && (o = !1);
            else if ('"' === t) o = !0;
            else if ('{' === t) c++;
            else if ('}' === t && 0 == --c) {
                u = a;
                break;
            }
        }
        if (u < 0) break;
        let g = e.slice(l + r.length, u + 1);
        i = u + 1;
        try {
            var n;
            let e = JSON.parse(g.replace(/\\\//g, '/')), r = null == e || null == (n = e.video) ? void 0 : n.url;
            'string' == typeof r && r.includes('.m3u8') && t.push(r);
        } catch (e) {}
    }
    return t;
}
function w(e, t) {
    if (t.length) try {
        Widget.storage.set(`play:${e}`, JSON.stringify({
            t: Date.now(),
            urls: t
        }));
    } catch (e) {}
}
loadLatest = (e)=>t(function*() {
        let { base: t, relay: r } = g(e || {});
        return b($(t, y(e || {})), t, r);
    })(), cg_latest = (e)=>t(function*() {
        return loadLatest(e);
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
        let { base: t, relay: r } = g(e || {}), i = String((null == e ? void 0 : e.genreId) || '').trim(), l = y(e || {});
        return i ? i.startsWith('tag:') ? b(x(t, i.slice(4), l), t, r) : /^[a-z0-9]+$/.test(i) ? b(v(t, i, l), t, r) : (console.log(`${n} loadGenreList 未知 genreId: ${i}`), []) : (console.log(`${n} loadGenreList 无 genreId`), []);
    })(), loadAllCategories = (e)=>t(function*() {
        return g(e || {}), c.map(([e, t])=>({
                id: e,
                type: 'detail',
                mediaType: 'genre',
                title: t,
                link: e
            }));
    })(), loadCarousel = (e)=>t(function*() {
        let { base: t, relay: r } = g(e || {}), i = [
            [
                '最新发布',
                $(t, 1)
            ],
            [
                '每日大赛',
                v(t, 'mrds', 1)
            ],
            [
                '热门大瓜',
                v(t, 'rdsj', 1)
            ]
        ], l = [];
        for (let [, e] of i)try {
            let r = yield p(e, t);
            l.push(h(r));
        } catch (t) {
            console.log(`${n} loadCarousel 抓取失败 ${e}: ${(null == t ? void 0 : t.message) || t}`), l.push([]);
        }
        let a = [], c = new Set(), o = 0;
        for(; a.length < 10;){
            let e = !1;
            for(let t = 0; t < i.length; t++){
                let n = l[t][o];
                if (!n || (e = !0, c.has(n.id))) continue;
                c.add(n.id);
                let s = f(n, r);
                if (s.subtitle = i[t][0], s.description = n.title, a.push(s), a.length >= 10) break;
            }
            if (!e) break;
            o++;
        }
        return a;
    })(), search = (e)=>t(function*() {
        let { base: t, relay: r } = g(e || {}), i = String((null == e ? void 0 : e.keyword) || (null == e ? void 0 : e.title) || (null == e ? void 0 : e.query) || '').trim();
        return i ? b(x(t, i, y(e || {})), t, r) : [];
    })();
let _ = [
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
        let l, a = String(e || ''), c = /^(?:cg51:)?(\d+)$/.exec(a.trim()), { base: o, relay: s } = u();
        if (!c) return console.log(`${n} loadDetail 非本站 link，沉默: ${a.slice(0, 60)}`), [];
        let g = c[1], y = '';
        try {
            y = String(Widget.storage.get(`cover:${g}`) || '');
        } catch (e) {}
        let b = '';
        try {
            b = yield p(`${o}/archives/${g}/`, o);
        } catch (t) {
            console.log(`${n} loadDetail ${g} 取页失败: ${(null == t ? void 0 : t.message) || t}`);
            let e = d(y, s);
            return i(r({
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
        let $ = /<h1 class="post-title[^"]*"[^>]*>([\s\S]*?)<\/h1>/.exec(b) || /itemprop="headline" content="([^"]+)"/.exec(b) || /<title>([^<]+)<\/title>/.exec(b), v = $ ? m($[1]).replace(/\s*\|\s*51吃瓜网.*$/, '').trim() : `帖子 ${g}`, x = /itemprop="image" content="(https?:\/\/[^"]+)"/.exec(b), j = d(x ? x[1] : y, s), S = (t = b, (l = /data-video_tag_name="([^"]*)"/.exec(t)) ? l[1].split(',').map((e)=>e.trim()).filter((e)=>e && '51吃瓜' !== e && '51吃瓜网' !== e) : []), O = k(b);
        w(g, O);
        let D = (function(e) {
            let t, r = e.indexOf('post-content'), i = r >= 0 ? e.slice(r) : e, n = [], l = /(?:x|z)-image-loader-url="(https?:\/\/[^"]+)"/g;
            for(; null !== (t = l.exec(i));){
                let e = t[1];
                if (!e.includes('/common/') && (n.includes(e) || n.push(e), n.length >= 12)) break;
            }
            return n;
        })(b).map((e)=>d(e, s)), P = O.length > 1 ? O.map((e, t)=>i(r({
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
            })) : [], N = h(b).filter((e)=>e.id !== g).slice(0, 10).map((e)=>f(e, s));
        return r(i(r({
            id: g,
            type: 'detail',
            title: v,
            link: `cg51:${g}`
        }, j ? {
            posterPath: j,
            coverUrl: j,
            backdropPath: j,
            coverRatio: 1.78
        } : {}), {
            mediaType: P.length > 1 ? 'tv' : 'movie',
            description: function(e, t) {
                let r = e.indexOf('post-content'), i = r >= 0 ? e.slice(r, r + 120000) : '', n = m(i = i.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<a[^>]*tjtagmanager[^>]*>[\s\S]*?<\/a>/g, ' ').replace(/<div[^>]*txt-apps[^>]*>[\s\S]*?<\/div>/g, ' '));
                for(let e = 0; e < 6; e++){
                    let e = n.slice(0, 120);
                    if (!_.some((t)=>e.includes(t))) break;
                    let t = n.indexOf('。', 40);
                    if (t < 0) break;
                    n = n.slice(t + 1).trim();
                }
                n.length > 380 && (n = `${n.slice(0, 380)}…`);
                let l = [];
                return n && l.push(n), t.length && l.push(`标签：${t.join(' / ')}`), l.join('\n');
            }(b, S) || void 0,
            genreItems: S.slice(0, 8).map((e)=>({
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
        let { base: t } = u(), r = String((null == e ? void 0 : e.link) || ''), i = String((null == e ? void 0 : e.id) || ''), l = /^cg51:(\d+)(?::(\d+))?$/.exec(r.trim());
        if (l || (l = /^cg51:(\d+)(?::(\d+))?$/.exec(i.trim())), l || (l = /^(\d+):(\d+)$/.exec(i.trim())), !l) return console.log(`${n} loadResource 非本站 id/link，沉默: ${(r || i).slice(0, 60)}`), [];
        let a = l[1], c = l[2] ? parseInt(l[2], 10) : 0, o = function(e) {
            try {
                let t = String(Widget.storage.get(`play:${e}`) || '');
                if (!t) return null;
                let r = JSON.parse(t);
                if (!r || 'number' != typeof r.t || !Array.isArray(r.urls) || Date.now() - r.t > 300000) return null;
                return r.urls.filter((e)=>'string' == typeof e && e.includes('.m3u8'));
            } catch (e) {
                return null;
            }
        }(a);
        if (!o) {
            let e = '';
            try {
                e = yield p(`${t}/archives/${a}/`, t);
            } catch (e) {
                return console.log(`${n} loadResource ${a} 取详情失败: ${(null == e ? void 0 : e.message) || e}`), [];
            }
            w(a, o = k(e));
        }
        let s = o[c] || '';
        return s ? [
            {
                name: '默认线路',
                description: '站方播放器直链（HLS）',
                url: s
            }
        ] : (console.log(`${n} loadResource ${a} 第${c + 1}集无播放地址（共 ${o.length} 集）`), []);
    })();
