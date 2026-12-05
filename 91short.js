function e(e, t, i, r, l, n, a) {
    try {
        var o = e[n](a), c = o.value;
    } catch (e) {
        i(e);
        return;
    }
    o.done ? t(c) : Promise.resolve(c).then(r, l);
}
function t(t) {
    return function() {
        var i = this, r = arguments;
        return new Promise(function(l, n) {
            var a = t.apply(i, r);
            function o(t) {
                e(a, l, n, o, c, "next", t);
            }
            function c(t) {
                e(a, l, n, o, c, "throw", t);
            }
            o(void 0);
        });
    };
}
function i(e) {
    for(var t = 1; t < arguments.length; t++){
        var i = null != arguments[t] ? arguments[t] : {}, r = Object.keys(i);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(i).filter(function(e) {
            return Object.getOwnPropertyDescriptor(i, e).enumerable;
        }))), r.forEach(function(t) {
            var r;
            r = i[t], t in e ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = r;
        });
    }
    return e;
}
function r(e, t) {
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
    id: 'v7777-91short',
    title: '91短视频',
    description: '91short 短视频：最新短视频、国产高清、标签片单与站内搜索，点开即播（HLS 直链）。按 Rex 最新模块规范（0.0.7 内核）编写，可在首页开启沉浸模式观看。站方封面是加密图，需要先把配套的封面解密 Worker 部署到你自己的 Cloudflare Workers，再把 Worker 根地址填进本模块设置的「封面中转地址」，封面才会显示；不填不影响播放。站点线路（cn8 等）失效时，可在设置里把「站点地址」换成站方最新线路。',
    author: 'v7777',
    site: 'https://cn8.91short.com',
    version: "0.2.4",
    requiredVersion: '0.0.7',
    contentType: 'video',
    iconurl: 'https://icon-2.dd.frcfwb.cn/no/logo.png',
    detailCacheDuration: 60,
    globalParams: [
        {
            name: 'baseUrl',
            title: '站点地址',
            type: 'input',
            description: '91short 线路地址，只填根地址。当前线路失效时换成站方最新地址（如 https://cn9.91short.com）',
            value: 'https://cn8.91short.com'
        },
        {
            name: 'coverRelay',
            title: '封面中转地址',
            type: 'input',
            description: '你部署的封面解密 Worker 根地址（如 https://short91-cover.xxx.workers.dev），只填根地址，模块自己拼 /img?u=。站方封面是加密图，不填则封面不显示，播放不受影响',
            value: ''
        }
    ],
    modules: [
        {
            id: 'loadLatest',
            title: '最新短视频',
            subtitle: '站点首页最新发布',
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
            id: 'loadHd',
            title: '国产高清',
            subtitle: '国产高清分类',
            functionName: 'loadHd',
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
            id: 'loadLabelList',
            title: '标签片单',
            subtitle: '某个标签下的短视频（从详情页标签点入）',
            functionName: 'loadLabelList',
            cacheDuration: 1800,
            params: [
                {
                    name: 'genreId',
                    title: '标签 ID',
                    type: 'input',
                    description: '客户端从详情页标签注入；留空时给出说明'
                },
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'loadKeywordList',
            title: '关键词片单',
            subtitle: '按关键词聚合的短视频（首页栏目用）',
            functionName: 'loadKeywordList',
            cacheDuration: 1800,
            params: [
                {
                    name: 'keyword',
                    title: '关键词',
                    type: 'input',
                    description: '首页栏目注入的关键词，如 美女正妹 / 91大神 / 国产AV / 门事件'
                },
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            id: 'loadCarousel',
            title: '精选轮播',
            subtitle: '首页顶部轮播图（最新短视频精选）',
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
            id: 'short_new',
            title: '短视频·最新',
            subtitle: '站点首页最新发布（首页栏目）',
            functionName: 'short_new',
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
            id: 'short_hd',
            title: '短视频·国产高清',
            subtitle: '国产高清分类（首页栏目）',
            functionName: 'short_hd',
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
            id: 'label_beauty',
            title: '短视频·美女正妹',
            subtitle: '站内「美女正妹」标签（首页栏目）',
            functionName: 'label_beauty',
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
            id: 'label_master',
            title: '短视频·91大神',
            subtitle: '站内「91大神」标签（首页栏目）',
            functionName: 'label_master',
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
            id: 'label_gcav',
            title: '短视频·国产 AV',
            subtitle: '站内「国产AV」标签（首页栏目）',
            functionName: 'label_gcav',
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
            id: 'label_event',
            title: '短视频·门事件',
            subtitle: '站内「门事件」标签（首页栏目）',
            functionName: 'label_event',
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
            id: 'label_daxiang',
            title: '短视频·大象传媒',
            subtitle: '站内「大象传媒」标签（首页栏目）',
            functionName: 'label_daxiang',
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
            id: 'label_variety',
            title: '短视频·情趣综艺',
            subtitle: '站内「情趣综艺」标签（首页栏目）',
            functionName: 'label_variety',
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
            id: 'film_new',
            title: 'AV电影·最新',
            subtitle: '电影区最新发布（首页栏目）',
            functionName: 'film_new',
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
            id: 'film_coded',
            title: 'AV电影·无码',
            subtitle: '电影区无码分类（首页栏目）',
            functionName: 'film_coded',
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
            id: 'film_sub',
            title: 'AV电影·中字',
            subtitle: '电影区中字分类（首页栏目）',
            functionName: 'film_sub',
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
            id: 'film_anime',
            title: 'AV电影·动漫',
            subtitle: '电影区动漫列表（首页栏目）',
            functionName: 'film_anime',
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
            id: 'film_classic',
            title: 'AV电影·经典三级',
            subtitle: '电影区经典三级列表（首页栏目）',
            functionName: 'film_classic',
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
            id: 'film_western',
            title: 'AV电影·欧美性爱',
            subtitle: '电影区欧美性爱列表（首页栏目）',
            functionName: 'film_western',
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
            id: 'film_review',
            title: 'AV电影·AV解说',
            subtitle: '电影区 AV 解说列表（首页栏目）',
            functionName: 'film_review',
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
            id: 'film_actor',
            title: 'AV电影·女优',
            subtitle: '电影区女优列表（首页栏目）',
            functionName: 'film_actor',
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
            id: 'loadFilmLabelList',
            title: '电影标签片单',
            subtitle: '某个电影标签下的影片（从电影详情页标签点入）',
            functionName: 'loadFilmLabelList',
            cacheDuration: 1800,
            params: [
                {
                    name: 'genreId',
                    title: '标签 ID',
                    type: 'input',
                    description: '客户端从电影详情页标签注入；留空时给出说明'
                },
                {
                    name: 'page',
                    title: '页码',
                    type: 'page'
                }
            ]
        },
        {
            type: 'stream',
            id: 'loadResource',
            title: '播放资源',
            functionName: 'loadResource',
            cacheDuration: 0,
            params: []
        }
    ],
    search: {
        id: 'search',
        title: '91短视频搜索',
        functionName: 'search',
        params: [
            {
                name: 'keyword',
                title: '关键词',
                type: 'input',
                description: '如 反差',
                value: ''
            }
        ]
    }
};
let l = '[91短视频]', n = 'https://cn8.91short.com';
function a(e) {
    let t = (null != e ? e : '').trim().replace(/\/+$/, '');
    return t && /^https?:\/\//i.test(t) ? t : n;
}
function o(e) {
    return (null != e ? e : '').trim().replace(/\/+$/, '');
}
function c(e) {
    let t = a(e.baseUrl), i = o(e.coverRelay);
    try {
        Widget.storage.set('g:base', t), Widget.storage.set('g:relay', i);
    } catch (e) {}
    return {
        base: t,
        relay: i
    };
}
function s() {
    let e = n, t = '';
    try {
        let i = Widget.storage.get('g:base');
        'string' == typeof i && i && (e = a(i));
        let r = Widget.storage.get('g:relay');
        'string' == typeof r && r && (t = o(r));
    } catch (e) {}
    return {
        base: e,
        relay: t
    };
}
function u(e, t) {
    return e ? t ? `${t}/img?u=${encodeURIComponent(e)}` : e : '';
}
function m(e, i) {
    return t(function*() {
        let t = yield Widget.http.get(e, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
                Referer: `${i}/`,
                Accept: 'text/html,application/xhtml+xml,*/*'
            }
        }), r = 'number' == typeof (null == t ? void 0 : t.statusCode) ? t.statusCode : 200;
        if (r >= 400) throw Error(`HTTP ${r}: ${e}`);
        let l = null == t ? void 0 : t.data;
        return 'string' == typeof l ? l : null == l ? '' : String(l);
    })();
}
function d(e, i = 'short') {
    return t(function*() {
        let t = yield Widget.html.load(e), r = [], l = new Set();
        return t('.module-item').each((e, n)=>{
            let a = t(n), o = a.find('film' === i ? 'a[href*="/film/"]' : 'a[href*="/short/"]').first(), c = (o.attr('href') || '').trim(), s = ('film' === i ? /\/film\/([A-Za-z0-9_%=-]+)/ : /\/short\/([A-Za-z0-9_%=-]+)/).exec(c);
            if (!s) return;
            let u = s[1];
            try {
                u = decodeURIComponent(u);
            } catch (e) {}
            if (l.has(u)) return;
            l.add(u);
            let m = (o.attr('title') || '').trim();
            m || (m = (a.find('.module-item-title').first().text() || '').trim()), m || (m = (a.find('img').first().attr('alt') || '').trim());
            let d = (a.find('img').first().attr('data-cover') || '').trim(), p = [], f = (a.find('.module-item-caption').first().text() || '').replace(/\s+/g, ' ').trim();
            f && p.push(f);
            let h = (a.find('.module-item-ru').first().text() || '').replace(/\s+/g, ' ').trim();
            if (h && h !== f && p.push(h), d) try {
                Widget.storage.set('film' === i ? `fcover:${u}` : `cover:${u}`, d), Widget.storage.set(`kind:${u}`, i);
            } catch (e) {}
            r.push({
                id: u,
                title: m || `短视频 ${u}`,
                cover: d,
                caption: p.join(' · '),
                kind: i
            });
        }), r;
    })();
}
function p(e, t) {
    let l = u(e.cover, t), n = 'film' === e.kind;
    return r(i({
        id: e.id,
        type: 'detail',
        title: e.title,
        link: n ? `film91:${e.id}` : `short91:${e.id}`
    }, l ? {
        posterPath: l,
        coverUrl: l,
        backdropPath: l,
        coverRatio: n ? 1.49 : 0.5625
    } : {}), {
        mediaType: 'movie',
        subtitle: e.caption || void 0
    });
}
function f(e) {
    let t = /<script[^>]*name="cc"[^>]*>\s*(\/m_sns\/[^<\s]+)\s*<\/script>/.exec(e);
    return t || (t = /url\s*=\s*"(\/m_sns\/[^"]+)"/.exec(e)) || (t = /(\/m_sns\/[A-Za-z0-9_/?=&%.-]+)/.exec(e)) ? t[1].trim() : '';
}
function h(e) {
    let t = parseInt((null != e ? e : '').trim(), 10);
    return Number.isFinite(t) && t > 0 ? t : 1;
}
function g(e, t) {
    return {
        id: 'diag:about',
        type: 'detail',
        title: e,
        link: 'short91:diag',
        mediaType: 'movie',
        description: t
    };
}
function y(e, i, r, l, n, a = 'short') {
    return t(function*() {
        if (r <= 1) {
            let t = yield m(l + i, l), r = yield d(t, a), o = f(t);
            try {
                o && Widget.storage.set(`nx:${e}:2`, o);
            } catch (e) {}
            return r.map((e)=>p(e, n));
        }
        let t = '';
        try {
            t = String(Widget.storage.get(`nx:${e}:${r}`) || '');
        } catch (e) {
            t = '';
        }
        if (!t) {
            let n = yield m(l + i, l), a = f(n), o = 1;
            for(; o < r && a;){
                o += 1;
                try {
                    Widget.storage.set(`nx:${e}:${o}`, a);
                } catch (e) {}
                if (o === r) {
                    t = a;
                    break;
                }
                a = f(n = yield m(l + a, l));
            }
            if (!t) return [];
        }
        let o = yield m(l + t, l), c = yield d(o, a), s = f(o);
        try {
            s && Widget.storage.set(`nx:${e}:${r + 1}`, s);
        } catch (e) {}
        return c.map((e)=>p(e, n));
    })();
}
function b(e, i) {
    return t(function*() {
        try {
            let t = yield i();
            if (0 === t.length) return [
                g(`${e}：这次没有取到内容`, '站点没有返回任何条目。可能是线路临时波动，或当前线路域名已变更——到模块设置里把「站点地址」换成站方最新线路后重试。')
            ];
            return t;
        } catch (t) {
            return console.log(`${l} ${e} 失败: ${(null == t ? void 0 : t.message) || t}`), [
                g(`${e}：取数失败（${(null == t ? void 0 : t.message) || '网络错误'}）`, '没能从站点取到这一屏。常见原因：当前线路域名已失效（在模块设置里把「站点地址」换成站方最新线路）、或网络临时波动，稍后重试。')
            ];
        }
    })();
}
function _(e, i, r) {
    return t(function*() {
        let { base: t, relay: l } = c(e), n = h(e.page), a = `/short/label_related_list/${encodeURIComponent(i)}`;
        return b(r, ()=>y(`label:${i}`, a, n, t, l));
    })();
}
function $(e, i, r, l) {
    return t(function*() {
        let { base: t, relay: n } = c(e), a = h(e.page);
        return b(l, ()=>y(i, r, a, t, n, 'film'));
    })();
}
loadLatest = (e)=>t(function*() {
        let { base: t, relay: i } = c(e), r = h(e.page);
        return b('最新短视频', ()=>y('latest', '/', r, t, i));
    })(), loadHd = (e)=>t(function*() {
        let { base: t, relay: i } = c(e), r = h(e.page);
        return b('国产高清', ()=>y('hd', '/short/home_category_list/hd', r, t, i));
    })(), loadLabelList = (e)=>t(function*() {
        let { base: i, relay: r } = c(e), l = h(e.page), n = (e.genreId || e.labelId || '').trim();
        if (!n) return [
            g('标签片单：从详情页的标签点进来', '这个分区没有独立入口：在任意视频的详情页点标签，就会打开对应标签的片单。首页可用的是「最新短视频」和「国产高清」两个分区。')
        ];
        let a = `/short/label_related_list/${encodeURIComponent(n)}`;
        return b('标签片单', ()=>t(function*() {
                let e = yield y(`label:${n}`, a, l, i, r);
                return e.length > 0 ? e : y(`flabel:${n}`, `/film/label_related_list/${encodeURIComponent(n)}`, l, i, r, 'film');
            })());
    })(), loadKeywordList = (e)=>t(function*() {
        let { base: i, relay: r } = c(e), l = (e.keyword || '').trim();
        return l ? b(`关键词 · ${l}`, ()=>t(function*() {
                let e = yield m(`${i}/search?wd=${encodeURIComponent(l)}`, i);
                return (yield d(e)).map((e)=>p(e, r));
            })()) : [
            g('关键词片单：没有关键词', '这个分区由首页栏目注入关键词打开；在模块里直接点进来时没有关键词可用。')
        ];
    })(), loadCarousel = (e)=>t(function*() {
        let { base: l, relay: n } = c(e);
        return b('精选轮播', ()=>t(function*() {
                let e = [
                    {
                        name: '最新',
                        listKey: 'latest',
                        firstPath: '/'
                    },
                    {
                        name: '国产高清',
                        listKey: 'hd',
                        firstPath: '/short/home_category_list/hd'
                    },
                    {
                        name: '美女正妹',
                        listKey: 'label:Ug_pu_kskqY=',
                        firstPath: `/short/label_related_list/${encodeURIComponent('Ug_pu_kskqY=')}`
                    },
                    {
                        name: '91大神',
                        listKey: 'label:otDa4t6lDDQ=',
                        firstPath: `/short/label_related_list/${encodeURIComponent('otDa4t6lDDQ=')}`
                    },
                    {
                        name: '国产AV',
                        listKey: 'label:1Bd0Zzp8D_E=',
                        firstPath: `/short/label_related_list/${encodeURIComponent('1Bd0Zzp8D_E=')}`
                    },
                    {
                        name: '门事件',
                        listKey: 'label:3QW8lOdBcls=',
                        firstPath: `/short/label_related_list/${encodeURIComponent('3QW8lOdBcls=')}`
                    },
                    {
                        name: '大象传媒',
                        listKey: 'label:F16wCJ3LmWY=',
                        firstPath: `/short/label_related_list/${encodeURIComponent('F16wCJ3LmWY=')}`
                    },
                    {
                        name: '情趣综艺',
                        listKey: 'label:-0S1LwkskU4=',
                        firstPath: `/short/label_related_list/${encodeURIComponent('-0S1LwkskU4=')}`
                    }
                ], a = yield Promise.all(e.map((e)=>t(function*() {
                        try {
                            return (yield y(e.listKey, e.firstPath, 1, l, n)).map((t)=>r(i({}, t), {
                                    subtitle: e.name,
                                    description: t.title
                                }));
                        } catch (e) {
                            return [];
                        }
                    })())), o = [], c = new Set(), s = 0;
                for(; o.length < 10;){
                    let e = !1;
                    for (let t of a){
                        if (o.length >= 10) break;
                        let i = t[s];
                        i && (e = !0, c.has(String(i.id)) || (c.add(String(i.id)), o.push(i)));
                    }
                    if (!e) break;
                    s += 1;
                }
                return o;
            })());
    })(), short_new = (e)=>t(function*() {
        return loadLatest(e);
    })(), short_hd = (e)=>t(function*() {
        return loadHd(e);
    })(), label_beauty = (e)=>t(function*() {
        return _(e, 'Ug_pu_kskqY=', '短视频·美女正妹');
    })(), label_master = (e)=>t(function*() {
        return _(e, 'otDa4t6lDDQ=', '短视频·91大神');
    })(), label_gcav = (e)=>t(function*() {
        return _(e, '1Bd0Zzp8D_E=', '短视频·国产 AV');
    })(), label_event = (e)=>t(function*() {
        return _(e, '3QW8lOdBcls=', '短视频·门事件');
    })(), label_daxiang = (e)=>t(function*() {
        return _(e, 'F16wCJ3LmWY=', '短视频·大象传媒');
    })(), label_variety = (e)=>t(function*() {
        return _(e, '-0S1LwkskU4=', '短视频·情趣综艺');
    })(), film_new = (e)=>t(function*() {
        return $(e, 'film:new', '/film', 'AV电影·最新');
    })(), film_coded = (e)=>t(function*() {
        return $(e, 'film:coded', '/film/home_category_list/coded', 'AV电影·无码');
    })(), film_sub = (e)=>t(function*() {
        return $(e, 'film:sub', '/film/home_category_list/chinese_subtitle', 'AV电影·中字');
    })(), film_anime = (e)=>t(function*() {
        return $(e, 'film:anime', '/film/home_list/jOSxa-4E27U%3D', 'AV电影·动漫');
    })(), film_classic = (e)=>t(function*() {
        return $(e, 'film:classic', '/film/home_list/uZg0vDL8P8A%3D', 'AV电影·经典三级');
    })(), film_western = (e)=>t(function*() {
        return $(e, 'film:western', '/film/home_list/LblejiEnM6s%3D', 'AV电影·欧美性爱');
    })(), film_review = (e)=>t(function*() {
        return $(e, 'film:review', '/film/home_list/vJq_GzRiesQ%3D', 'AV电影·AV解说');
    })(), film_actor = (e)=>t(function*() {
        return $(e, 'film:actor', '/film/home_actor_list', 'AV电影·女优');
    })(), loadFilmLabelList = (e)=>t(function*() {
        let { base: t, relay: i } = c(e), r = h(e.page), l = (e.genreId || e.labelId || '').trim();
        if (!l) return [
            g('电影标签片单：从电影详情页的标签点进来', '这个分区没有独立入口：在任意电影的详情页点标签，就会打开对应标签的片单。')
        ];
        let n = `/film/label_related_list/${encodeURIComponent(l)}`;
        return b('电影标签片单', ()=>y(`flabel:${l}`, n, r, t, i, 'film'));
    })(), search = (e)=>t(function*() {
        let { base: i, relay: r } = c(e), l = (e.keyword || e.title || e.query || '').trim();
        return l ? b('搜索', ()=>t(function*() {
                let e = yield m(`${i}/search?wd=${encodeURIComponent(l)}`, i);
                return (yield d(e)).map((e)=>p(e, r));
            })()) : [];
    })(), loadDetail = (e)=>t(function*() {
        let t = (null != e ? e : '').trim();
        if ('short91:diag' === t) return {
            id: 'diag:about',
            type: 'detail',
            title: '91短视频 · 说明',
            link: 'short91:diag',
            mediaType: 'movie',
            description: "这是按 Rex 0.0.7 新内核重写的 91short 模块：数据来自站方公开网页，点开视频即可播放（HLS 直链）。\n封面：站方封面是 AES 加密图，必须经你自部署的封面解密 Worker 中转才显示——把 Worker 根地址填进模块设置的「封面中转地址」即可；不填不影响播放。\n线路：当前线路域名失效时，在设置里把「站点地址」换成站方最新线路（如 cn9）。\n标签：在详情页点标签可打开对应标签片单。"
        };
        let n = /^film91:/.test(t) || /\/film\//.test(t), a = n ? /film91:([A-Za-z0-9_%=-]+)/.exec(t) || /\/film\/([A-Za-z0-9_%=-]+)/.exec(t) : /short91:([A-Za-z0-9_%=-]+)/.exec(t) || /\/short\/([A-Za-z0-9_%=-]+)/.exec(t);
        if (!a) return [];
        let o = a[1];
        try {
            o = decodeURIComponent(o);
        } catch (e) {}
        let c = n ? 'film' : 'short', f = n ? 'film91' : 'short91', h = n ? `fcover:${o}` : `cover:${o}`, g = n ? 1.49 : 0.5625, { base: y, relay: b } = s(), _ = '';
        try {
            _ = yield m(`${y}/${c}/${o}`, y);
        } catch (n) {
            console.log(`${l} loadDetail ${o} 取页失败: ${(null == n ? void 0 : n.message) || n}`);
            let e = '';
            try {
                e = String(Widget.storage.get(h) || '');
            } catch (t) {
                e = '';
            }
            let t = u(e, b);
            return r(i({
                id: o,
                type: 'detail',
                title: `短视频 ${o}`,
                link: `${f}:${o}`
            }, t ? {
                posterPath: t,
                coverUrl: t,
                backdropPath: t,
                coverRatio: g
            } : {}), {
                mediaType: 'movie',
                description: '详情页这次没打开，但播放不依赖详情——直接点播放即可。若反复失败，可能是线路域名已变更，去模块设置里换最新「站点地址」。'
            });
        }
        let $ = yield Widget.html.load(_), v = ($('title').first().text() || '').trim();
        (v = v.replace(/\s*-\s*91短视频\s*$/, '').replace(/_+$/, '').trim()) || (v = `短视频 ${o}`);
        let D = [], k = new Set();
        $('a[href*="label_related_list/"]').each((e, t)=>{
            let i = ($(t).attr('href') || '').trim(), r = /label_related_list\/([^"?#]+)/.exec(i);
            if (!r) return;
            let l = r[1];
            try {
                l = decodeURIComponent(l);
            } catch (e) {}
            if (k.has(l)) return;
            k.add(l);
            let n = ($(t).text() || '').replace(/\s+/g, ' ').trim();
            if (!n) {
                let e = /[?&]title=([^&]+)/.exec(i);
                if (e) try {
                    n = decodeURIComponent(e[1]);
                } catch (t) {
                    n = e[1];
                }
            }
            n && D.push({
                id: l,
                title: n
            });
        });
        let w = '';
        try {
            w = String(Widget.storage.get(h) || '');
        } catch (e) {
            w = '';
        }
        let x = u(w, b), A = (yield d(_, n ? 'film' : 'short')).filter((e)=>e.id !== o).slice(0, 12).map((e)=>p(e, b)), P = [];
        return D.length > 0 && P.push(`标签：${D.map((e)=>e.title).join('、')}`), P.push(`来源：${y}/${c}/${o}`), r(i({
            id: o,
            type: 'detail',
            title: v,
            link: `${f}:${o}`
        }, x ? {
            posterPath: x,
            coverUrl: x,
            backdropPath: x,
            coverRatio: g
        } : {}), {
            mediaType: 'movie',
            genreItems: D.length > 0 ? D : void 0,
            relatedItems: A.length > 0 ? A : void 0,
            description: P.join('\n')
        });
    })(), loadResource = (e)=>t(function*() {
        var t;
        let i = s(), r = (null == e ? void 0 : e.baseUrl) ? a(e.baseUrl) : i.base, n = String(null != (t = null == e ? void 0 : e.id) ? t : '').trim(), o = /^film91:/.test(String((null == e ? void 0 : e.link) || ''));
        if (!n && (null == e ? void 0 : e.link)) {
            let t = /short91:([A-Za-z0-9_%=-]+)/.exec(String(e.link)) || /\/short\/([A-Za-z0-9_%=-]+)/.exec(String(e.link)) || /film91:([A-Za-z0-9_%=-]+)/.exec(String(e.link)) || /\/film\/([A-Za-z0-9_%=-]+)/.exec(String(e.link));
            if (t) {
                n = t[1];
                try {
                    n = decodeURIComponent(n);
                } catch (e) {}
            }
        }
        if (n && !o) try {
            o = 'film' === String(Widget.storage.get(`kind:${n}`) || '');
        } catch (e) {}
        if (!n) return console.log(`${l} loadResource 无 id`), [];
        try {
            let e = yield m(`${r}/${o ? 'film' : 'short'}/${n}`, r), t = /(?:t2player|player)\.html\?url=([^"'&\s]+)/.exec(e);
            if (t) {
                let e = t[1];
                try {
                    e = decodeURIComponent(e);
                } catch (e) {}
                if (/^https?:\/\//i.test(e) && e.includes('.m3u8')) return [
                    {
                        name: '默认线路',
                        description: '站方播放器直链（HLS）',
                        url: e
                    }
                ];
            }
            let i = /(https?:\/\/[^\s"'<>]+\.m3u8[^\s"'<>]*)/.exec(e);
            if (i) return [
                {
                    name: '默认线路',
                    description: '详情页直链（HLS）',
                    url: i[1]
                }
            ];
            console.log(`${l} loadResource ${n} 详情页未找到播放地址，走兜底拼法`);
        } catch (e) {
            console.log(`${l} loadResource ${n} 取详情失败，走兜底拼法: ${(null == e ? void 0 : e.message) || e}`);
        }
        return o ? [
            {
                name: '默认线路',
                description: '固定拼法直链（HLS）',
                url: `https://cc.xn--zoomm.com/ofilm/${n}/index.m3u8`
            }
        ] : [
            {
                name: '默认线路',
                description: '固定拼法直链（HLS）',
                url: `https://ehapp2.dd.frcfwb.cn/cshort/${n}.m3u8`
            }
        ];
    })();
