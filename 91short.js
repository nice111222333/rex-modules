function e(e, t, i, l, r, a, n) {
    try {
        var o = e[a](n), c = o.value;
    } catch (e) {
        i(e);
        return;
    }
    o.done ? t(c) : Promise.resolve(c).then(l, r);
}
function t(t) {
    return function() {
        var i = this, l = arguments;
        return new Promise(function(r, a) {
            var n = t.apply(i, l);
            function o(t) {
                e(n, r, a, o, c, "next", t);
            }
            function c(t) {
                e(n, r, a, o, c, "throw", t);
            }
            o(void 0);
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
let r = [
    {
        title: '全部',
        value: ''
    },
    {
        title: '巨乳',
        value: 'tKERpy7YMRM'
    },
    {
        title: '人妻・主妇',
        value: 'ykT5Cm1Yr1M'
    },
    {
        title: '人妻',
        value: 'WMiVYgQgfSc='
    },
    {
        title: '中出内射',
        value: '7H9-e-GS9cg='
    },
    {
        title: '中出',
        value: 'xUaqOgQ24G0'
    },
    {
        title: '美乳巨乳',
        value: 'aWkce4m8jE0='
    },
    {
        title: '美少女',
        value: '2DhpHtUEzmg='
    },
    {
        title: '痴女',
        value: 'D70XdgK6RtI='
    },
    {
        title: '熟女',
        value: 'E8j_2eZMFt0='
    },
    {
        title: '深喉',
        value: 'aLMp2kxbWbQ='
    },
    {
        title: '口交',
        value: 's43rOlD7swA'
    },
    {
        title: '制服诱惑',
        value: 'v21sgQHD8ic='
    },
    {
        title: '学生',
        value: '4rqQWwv4S5I='
    },
    {
        title: '颜射',
        value: 'hmZoNVEjBMI='
    },
    {
        title: '美尻',
        value: '8zFikCeL0k0'
    },
    {
        title: '淫语',
        value: 'Jb23i-7y7oI'
    },
    {
        title: '近亲相姦',
        value: 'qu5ZQaVyQjw'
    },
    {
        title: '颜面骑乘',
        value: 'RxawfHfka5Q='
    },
    {
        title: '打手枪',
        value: 'CT0R8Xpldz8'
    },
    {
        title: '主观视角',
        value: 'ANlxLgEL-7A='
    },
    {
        title: '女教师',
        value: 'WS7sjXirTLQ='
    },
    {
        title: '角色扮演',
        value: 'BuyhtOfSwB8='
    },
    {
        title: '多人群炮',
        value: '2VZ5dXZgyzE='
    },
    {
        title: '无码破坏',
        value: 'atMF8ETVySE='
    },
    {
        title: 'M男',
        value: 'R73GH2PlwPw'
    },
    {
        title: 'OL',
        value: 'kfq5KwKda_I'
    }
], a = {
    name: 'genre',
    title: '题材',
    type: 'enumeration',
    description: '板块页顶部的题材筛选；选了题材看全站该题材片单',
    enumOptions: r
};
WidgetMetadata = {
    id: 'v7777-91short',
    title: '91短视频',
    description: '91short 短视频：最新短视频、国产高清、标签片单与站内搜索，点开即播（HLS 直链）。按 Rex 最新模块规范（0.0.7 内核）编写，可在首页开启沉浸模式观看。站方封面是加密图，需要先把配套的封面解密 Worker 部署到你自己的 Cloudflare Workers，再把 Worker 根地址填进本模块设置的「封面中转地址」，封面才会显示；不填不影响播放。站点线路（cn8 等）失效时，可在设置里把「站点地址」换成站方最新线路。',
    author: 'v7777',
    site: 'https://cn8.91short.com',
    version: "0.2.10",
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
            cacheDuration: 30,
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
            cacheDuration: 30,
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
            subtitle: '电影区无码分类（首页栏目，页内可按题材筛选）',
            functionName: 'film_coded',
            cacheDuration: 1800,
            params: [
                a,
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
            subtitle: '电影区中字分类（首页栏目，页内可按题材筛选）',
            functionName: 'film_sub',
            cacheDuration: 1800,
            params: [
                a,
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
            subtitle: '电影区经典三级列表（首页栏目，页内可按题材筛选）',
            functionName: 'film_classic',
            cacheDuration: 1800,
            params: [
                a,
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
            subtitle: '电影区欧美性爱列表（首页栏目，页内可按题材筛选）',
            functionName: 'film_western',
            cacheDuration: 1800,
            params: [
                a,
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
let n = '[91短视频]', o = 'https://cn8.91short.com', c = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
function s(e) {
    let t = (null != e ? e : '').trim().replace(/\/+$/, '');
    return t && /^https?:\/\//i.test(t) ? t : o;
}
function u(e) {
    return (null != e ? e : '').trim().replace(/\/+$/, '');
}
function d(e) {
    let t = s(e.baseUrl), i = u(e.coverRelay);
    try {
        Widget.storage.set('g:base', t), Widget.storage.set('g:relay', i);
    } catch (e) {}
    return {
        base: t,
        relay: i
    };
}
function m() {
    let e = o, t = '';
    try {
        let i = Widget.storage.get('g:base');
        'string' == typeof i && i && (e = s(i));
        let l = Widget.storage.get('g:relay');
        'string' == typeof l && l && (t = u(l));
    } catch (e) {}
    return {
        base: e,
        relay: t
    };
}
function f(e, t) {
    return e ? t ? `${t}/img?u=${encodeURIComponent(e)}` : e : '';
}
function p(e, i) {
    return t(function*() {
        let t = yield Widget.http.get(e, {
            headers: {
                'User-Agent': c,
                Referer: `${i}/`,
                Accept: 'text/html,application/xhtml+xml,*/*'
            }
        }), l = 'number' == typeof (null == t ? void 0 : t.statusCode) ? t.statusCode : 200;
        if (l >= 400) throw Error(`HTTP ${l}: ${e}`);
        let r = null == t ? void 0 : t.data;
        return 'string' == typeof r ? r : null == r ? '' : String(r);
    })();
}
function g(e, i = 'short') {
    return t(function*() {
        let t = yield Widget.html.load(e), l = [], r = new Set();
        return t('.module-item').each((e, a)=>{
            let n = t(a), o = n.find('film' === i ? 'a[href*="/film/"]' : 'a[href*="/short/"]').first(), c = (o.attr('href') || '').trim(), s = ('film' === i ? /\/film\/([A-Za-z0-9_%=-]+)/ : /\/short\/([A-Za-z0-9_%=-]+)/).exec(c);
            if (!s) return;
            let u = s[1];
            try {
                u = decodeURIComponent(u);
            } catch (e) {}
            if (r.has(u)) return;
            r.add(u);
            let d = (o.attr('title') || '').trim();
            d || (d = (n.find('.module-item-title').first().text() || '').trim()), d || (d = (n.find('img').first().attr('alt') || '').trim());
            let m = (n.find('img').first().attr('data-cover') || '').trim(), f = [], p = (n.find('.module-item-caption').first().text() || '').replace(/\s+/g, ' ').trim();
            p && f.push(p);
            let g = (n.find('.module-item-ru').first().text() || '').replace(/\s+/g, ' ').trim();
            if (g && g !== p && f.push(g), m) try {
                Widget.storage.set('film' === i ? `fcover:${u}` : `cover:${u}`, m), Widget.storage.set(`kind:${u}`, i);
            } catch (e) {}
            l.push({
                id: u,
                title: d || `短视频 ${u}`,
                cover: m,
                caption: f.join(' · '),
                kind: i
            });
        }), l;
    })();
}
function h(e, t) {
    let r = f(e.cover, t), a = 'film' === e.kind;
    return l(i({
        id: e.id,
        type: 'detail',
        title: e.title,
        link: a ? `film91:${e.id}` : `short91:${e.id}`
    }, r ? {
        posterPath: r,
        coverUrl: r,
        backdropPath: r,
        coverRatio: a ? 1.49 : 0.5625
    } : {}), {
        mediaType: 'movie',
        subtitle: e.caption || void 0
    });
}
function y(e) {
    let t = /<script[^>]*name="cc"[^>]*>\s*(\/m_sns\/[^<\s]+)\s*<\/script>/.exec(e);
    return t || (t = /url\s*=\s*"(\/m_sns\/[^"]+)"/.exec(e)) || (t = /(\/m_sns\/[A-Za-z0-9_/?=&%.-]+)/.exec(e)) ? t[1].trim() : '';
}
function b(e) {
    let t = parseInt((null != e ? e : '').trim(), 10);
    return Number.isFinite(t) && t > 0 ? t : 1;
}
function _(e, t) {
    return {
        id: 'diag:about',
        type: 'detail',
        title: e,
        link: 'short91:diag',
        mediaType: 'movie',
        description: t
    };
}
function v(e, i, l, r, a, n = 'short') {
    return t(function*() {
        if (l <= 1) {
            let t = yield p(r + i, r), l = yield g(t, n), o = y(t);
            try {
                o && Widget.storage.set(`nx:${e}:2`, o);
            } catch (e) {}
            return l.map((e)=>h(e, a));
        }
        let t = '';
        try {
            t = String(Widget.storage.get(`nx:${e}:${l}`) || '');
        } catch (e) {
            t = '';
        }
        if (!t) {
            let a = yield p(r + i, r), n = y(a), o = 1;
            for(; o < l && n;){
                o += 1;
                try {
                    Widget.storage.set(`nx:${e}:${o}`, n);
                } catch (e) {}
                if (o === l) {
                    t = n;
                    break;
                }
                n = y(a = yield p(r + n, r));
            }
            if (!t) return [];
        }
        let o = yield p(r + t, r), c = yield g(o, n), s = y(o);
        try {
            s && Widget.storage.set(`nx:${e}:${l + 1}`, s);
        } catch (e) {}
        return c.map((e)=>h(e, a));
    })();
}
function $(e, i) {
    return t(function*() {
        try {
            let t = yield i();
            if (0 === t.length) return [
                _(`${e}：这次没有取到内容`, '站点没有返回任何条目。可能是线路临时波动，或当前线路域名已变更——到模块设置里把「站点地址」换成站方最新线路后重试。')
            ];
            return t;
        } catch (t) {
            return console.log(`${n} ${e} 失败: ${(null == t ? void 0 : t.message) || t}`), [
                _(`${e}：取数失败（${(null == t ? void 0 : t.message) || '网络错误'}）`, '没能从站点取到这一屏。常见原因：当前线路域名已失效（在模块设置里把「站点地址」换成站方最新线路）、或网络临时波动，稍后重试。')
            ];
        }
    })();
}
function w(e) {
    return t(function*() {
        try {
            yield new Promise((t)=>setTimeout(t, e));
        } catch (e) {}
    })();
}
function k(e, i, l) {
    return t(function*() {
        let { base: t, relay: r } = d(e), a = b(e.page), n = `/short/label_related_list/${encodeURIComponent(i)}`;
        return $(l, ()=>v(`label:${i}`, n, a, t, r));
    })();
}
function D(e, i, l, a) {
    return t(function*() {
        let { base: t, relay: n } = d(e), o = b(e.page), c = (e.genre || '').trim();
        if (c && r.some((e)=>e.value === c)) {
            let e = `/film/label_related_list/${encodeURIComponent(c)}`;
            return $(a, ()=>v(`flabel:${c}`, e, o, t, n, 'film'));
        }
        return $(a, ()=>v(i, l, o, t, n, 'film'));
    })();
}
loadLatest = (e)=>t(function*() {
        let { base: i, relay: l } = d(e), r = b(e.page);
        return $('最新短视频', ()=>t(function*() {
                let e = ()=>t(function*() {
                        try {
                            return yield v('latest', '/', r, i, l);
                        } catch (e) {
                            return console.log(`${n} 最新短视频取数异常，重试: ${(null == e ? void 0 : e.message) || e}`), [];
                        }
                    })(), a = yield e();
                return 0 === a.length && r <= 1 && (yield w(900), 0 === (a = yield e()).length && (yield w(1800), a = yield e())), a;
            })());
    })(), loadHd = (e)=>t(function*() {
        let { base: t, relay: i } = d(e), l = b(e.page);
        return $('国产高清', ()=>v('hd', '/short/home_category_list/hd', l, t, i));
    })(), loadLabelList = (e)=>t(function*() {
        let { base: i, relay: l } = d(e), r = b(e.page), a = (e.genreId || e.labelId || '').trim();
        if (!a) return [
            _('标签片单：从详情页的标签点进来', '这个分区没有独立入口：在任意视频的详情页点标签，就会打开对应标签的片单。首页可用的是「最新短视频」和「国产高清」两个分区。')
        ];
        let n = `/short/label_related_list/${encodeURIComponent(a)}`;
        return $('标签片单', ()=>t(function*() {
                let e = yield v(`label:${a}`, n, r, i, l);
                return e.length > 0 ? e : v(`flabel:${a}`, `/film/label_related_list/${encodeURIComponent(a)}`, r, i, l, 'film');
            })());
    })(), loadKeywordList = (e)=>t(function*() {
        let { base: i, relay: l } = d(e), r = (e.keyword || '').trim();
        return r ? $(`关键词 · ${r}`, ()=>t(function*() {
                let e = yield p(`${i}/search?wd=${encodeURIComponent(r)}`, i);
                return (yield g(e)).map((e)=>h(e, l));
            })()) : [
            _('关键词片单：没有关键词', '这个分区由首页栏目注入关键词打开；在模块里直接点进来时没有关键词可用。')
        ];
    })(), loadCarousel = (e)=>t(function*() {
        let { base: r, relay: a } = d(e);
        return $('精选轮播', ()=>t(function*() {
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
                ], n = yield Promise.all(e.map((e)=>t(function*() {
                        try {
                            return (yield v(e.listKey, e.firstPath, 1, r, a)).map((t)=>l(i({}, t), {
                                    subtitle: e.name,
                                    description: t.title
                                }));
                        } catch (e) {
                            return [];
                        }
                    })())), o = [], c = new Set(), s = 0;
                for(; o.length < 10;){
                    let e = !1;
                    for (let t of n){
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
        return k(e, 'Ug_pu_kskqY=', '短视频·美女正妹');
    })(), label_master = (e)=>t(function*() {
        return k(e, 'otDa4t6lDDQ=', '短视频·91大神');
    })(), label_gcav = (e)=>t(function*() {
        return k(e, '1Bd0Zzp8D_E=', '短视频·国产 AV');
    })(), label_event = (e)=>t(function*() {
        return k(e, '3QW8lOdBcls=', '短视频·门事件');
    })(), label_daxiang = (e)=>t(function*() {
        return k(e, 'F16wCJ3LmWY=', '短视频·大象传媒');
    })(), label_variety = (e)=>t(function*() {
        return k(e, '-0S1LwkskU4=', '短视频·情趣综艺');
    })(), film_new = (e)=>t(function*() {
        return D(e, 'film:new', '/film', 'AV电影·最新');
    })(), film_coded = (e)=>t(function*() {
        return D(e, 'film:coded', '/film/home_category_list/coded', 'AV电影·无码');
    })(), film_sub = (e)=>t(function*() {
        return D(e, 'film:sub', '/film/home_category_list/chinese_subtitle', 'AV电影·中字');
    })(), film_anime = (e)=>t(function*() {
        return D(e, 'film:anime', '/film/home_list/jOSxa-4E27U%3D', 'AV电影·动漫');
    })(), film_classic = (e)=>t(function*() {
        return D(e, 'film:classic', '/film/home_list/uZg0vDL8P8A%3D', 'AV电影·经典三级');
    })(), film_western = (e)=>t(function*() {
        return D(e, 'film:western', '/film/home_list/LblejiEnM6s%3D', 'AV电影·欧美性爱');
    })(), film_review = (e)=>t(function*() {
        return D(e, 'film:review', '/film/home_list/vJq_GzRiesQ%3D', 'AV电影·AV解说');
    })(), film_actor = (e)=>t(function*() {
        return D(e, 'film:actor', '/film/home_actor_list', 'AV电影·女优');
    })(), loadFilmLabelList = (e)=>t(function*() {
        let { base: t, relay: i } = d(e), l = b(e.page), r = (e.genreId || e.labelId || '').trim();
        if (!r) return [
            _('电影标签片单：从电影详情页的标签点进来', '这个分区没有独立入口：在任意电影的详情页点标签，就会打开对应标签的片单。')
        ];
        let a = `/film/label_related_list/${encodeURIComponent(r)}`;
        return $('电影标签片单', ()=>v(`flabel:${r}`, a, l, t, i, 'film'));
    })(), search = (e)=>t(function*() {
        let { base: i, relay: l } = d(e), r = (e.keyword || e.title || e.query || '').trim();
        return r ? $('搜索', ()=>t(function*() {
                let e = yield p(`${i}/search?wd=${encodeURIComponent(r)}`, i);
                return (yield g(e)).map((e)=>h(e, l));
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
        let r = /^film91:/.test(t) || /\/film\//.test(t), a = r ? /film91:([A-Za-z0-9_%=-]+)/.exec(t) || /\/film\/([A-Za-z0-9_%=-]+)/.exec(t) : /short91:([A-Za-z0-9_%=-]+)/.exec(t) || /\/short\/([A-Za-z0-9_%=-]+)/.exec(t);
        if (!a) return [];
        let o = a[1];
        try {
            o = decodeURIComponent(o);
        } catch (e) {}
        let c = r ? 'film' : 'short', s = r ? 'film91' : 'short91', u = r ? `fcover:${o}` : `cover:${o}`, d = r ? 1.49 : 0.5625, { base: y, relay: b } = m(), _ = '';
        try {
            _ = yield p(`${y}/${c}/${o}`, y);
        } catch (r) {
            console.log(`${n} loadDetail ${o} 取页失败: ${(null == r ? void 0 : r.message) || r}`);
            let e = '';
            try {
                e = String(Widget.storage.get(u) || '');
            } catch (t) {
                e = '';
            }
            let t = f(e, b);
            return l(i({
                id: o,
                type: 'detail',
                title: `短视频 ${o}`,
                link: `${s}:${o}`
            }, t ? {
                posterPath: t,
                coverUrl: t,
                backdropPath: t,
                coverRatio: d
            } : {}), {
                mediaType: 'movie',
                description: '详情页这次没打开，但播放不依赖详情——直接点播放即可。若反复失败，可能是线路域名已变更，去模块设置里换最新「站点地址」。'
            });
        }
        let v = yield Widget.html.load(_), $ = (v('title').first().text() || '').trim();
        ($ = $.replace(/\s*-\s*91短视频\s*$/, '').replace(/_+$/, '').trim()) || ($ = `短视频 ${o}`);
        let w = [], k = new Set();
        v('a[href*="label_related_list/"]').each((e, t)=>{
            let i = (v(t).attr('href') || '').trim(), l = /label_related_list\/([^"?#]+)/.exec(i);
            if (!l) return;
            let r = l[1];
            try {
                r = decodeURIComponent(r);
            } catch (e) {}
            if (k.has(r)) return;
            k.add(r);
            let a = (v(t).text() || '').replace(/\s+/g, ' ').trim();
            if (!a) {
                let e = /[?&]title=([^&]+)/.exec(i);
                if (e) try {
                    a = decodeURIComponent(e[1]);
                } catch (t) {
                    a = e[1];
                }
            }
            a && w.push({
                id: r,
                title: a
            });
        });
        let D = '';
        try {
            D = String(Widget.storage.get(u) || '');
        } catch (e) {
            D = '';
        }
        let R = f(D, b), x = (yield g(_, r ? 'film' : 'short')).filter((e)=>e.id !== o).slice(0, 12).map((e)=>h(e, b)), A = [];
        return w.length > 0 && A.push(`标签：${w.map((e)=>e.title).join('、')}`), A.push(`来源：${y}/${c}/${o}`), l(i({
            id: o,
            type: 'detail',
            title: $,
            link: `${s}:${o}`
        }, R ? {
            posterPath: R,
            coverUrl: R,
            backdropPath: R,
            coverRatio: d
        } : {}), {
            mediaType: 'movie',
            genreItems: w.length > 0 ? w : void 0,
            relatedItems: x.length > 0 ? x : void 0,
            description: A.join('\n')
        });
    })(), loadResource = (e)=>t(function*() {
        var t;
        let i = m(), l = (null == e ? void 0 : e.baseUrl) ? s(e.baseUrl) : i.base, r = String(null != (t = null == e ? void 0 : e.id) ? t : '').trim(), a = /^film91:/.test(String((null == e ? void 0 : e.link) || ''));
        if (!r && (null == e ? void 0 : e.link)) {
            let t = /short91:([A-Za-z0-9_%=-]+)/.exec(String(e.link)) || /\/short\/([A-Za-z0-9_%=-]+)/.exec(String(e.link)) || /film91:([A-Za-z0-9_%=-]+)/.exec(String(e.link)) || /\/film\/([A-Za-z0-9_%=-]+)/.exec(String(e.link));
            if (t) {
                r = t[1];
                try {
                    r = decodeURIComponent(r);
                } catch (e) {}
            }
        }
        if (r && !a) try {
            a = 'film' === String(Widget.storage.get(`kind:${r}`) || '');
        } catch (e) {}
        if (!r) return console.log(`${n} loadResource 无 id`), [];
        try {
            r = decodeURIComponent(r);
        } catch (e) {}
        if (!/^[A-Za-z0-9_=-]+$/.test(r) || r.length > 40) return console.log(`${n} loadResource 非本站 id，沉默: ${r.slice(0, 60)}`), [];
        let o = `${l}/${a ? 'film' : 'short'}/${r}`, u = '', d = !1;
        try {
            let e = yield p(o, l);
            d = e.includes(r) || e.includes(encodeURIComponent(r));
            let t = /(?:t2player|player)\.html\?url=([^"'&\s]+)/.exec(e);
            if (t) {
                let e = t[1];
                try {
                    e = decodeURIComponent(e);
                } catch (e) {}
                /^https?:\/\//i.test(e) && e.includes('.m3u8') && (u = e);
            }
            if (!u) {
                let t = /(https?:\/\/[^\s"'<>]+\.m3u8[^\s"'<>]*)/.exec(e);
                t && (u = t[1]);
            }
            u || console.log(`${n} loadResource ${r} 详情页未找到播放地址，走兜底拼法`);
        } catch (e) {
            console.log(`${n} loadResource ${r} 取详情失败，走兜底拼法: ${(null == e ? void 0 : e.message) || e}`);
        }
        if (u) return [
            {
                name: '默认线路',
                description: '站方播放器直链（HLS）',
                url: u
            }
        ];
        if (!d) return console.log(`${n} loadResource ${r} 详情页未确认是本站视频，沉默`), [];
        let f = a ? `https://cc.xn--zoomm.com/ofilm/${r}/index.m3u8` : `https://ehapp2.dd.frcfwb.cn/cshort/${r}.m3u8`;
        try {
            let e = yield Widget.http.get(f, {
                headers: {
                    'User-Agent': c,
                    Referer: `${l}/`
                }
            }), t = 'number' == typeof (null == e ? void 0 : e.statusCode) ? e.statusCode : 200, i = 'string' == typeof (null == e ? void 0 : e.data) ? e.data : '';
            if (t < 400 && ('' === i || i.includes('#EXTM3U'))) return [
                {
                    name: '默认线路',
                    description: '固定拼法直链（HLS）',
                    url: f
                }
            ];
            console.log(`${n} loadResource ${r} 兜底地址验活失败 status=${t}，沉默`);
        } catch (e) {
            console.log(`${n} loadResource ${r} 兜底地址验活异常，沉默: ${(null == e ? void 0 : e.message) || e}`);
        }
        return [];
    })();
