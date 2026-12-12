const useService = false;
const titles = {"pages/brief/index":"盘前早报","pages/picker/index":"选择关注","pages/detail/index":"早报详情","pages/source/index":"消息详情"};
const templates = (()=>{var G={};var R={};var X=function(a){return a==null?Object.create(null):a};var Y=function(a){return a==null?'':String(a)};var Z=function(a,b){if(a===true)return true;if(a)return a[b]};var P=function(a){return typeof a==='function'?a:()=>{}};var Q={a:function(a){for(var i=0;i<a.length;i++)if(a[i])return a},b:function(b){var a=Object.values(b);for(var i=0;i<a.length;i++)if(a[i])return a}};G["pages/brief/index"]=(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U,A)=>{if(typeof R.setEventListenerWrapper==='function')R.setEventListenerWrapper(Q.C);var L=R.c,M=R.m,O=R.r,K=U===true,c,f=(C)=>{},h,j=(C,T)=>{C||K||U.dateLabel?T(Y(D.dateLabel)):T()},i=(C,T,E)=>{if(h===1){E("text",{},(N,C)=>{if(C)L(N,"edition-date")},j)}},k=(C,T)=>{var $A=D.weekday&&D.updateText;var $B=D.updateText;C||K||!!(U.weekday||U.weekday||U.updateText||($A?undefined:undefined)||U.updateText||($B?!!U.updateText||undefined:undefined))||undefined?T(Y(Y(D.weekday)+Y($A?" · ":"")+Y($B?D.updateText+" 发布":""))):T()},g=(C,T,E,B)=>{h=D.dateText?1:0;B(h,i);E("text",{},(N,C)=>{if(C)L(N,"edition-time")},k)},e=(C,T,E)=>{E("img",{},(N,C)=>{if(C)L(N,"morning-art");if(C)O(N,"src","morning.jpg");if(C)O(N,"mode","aspectFit");if(C)O(N,"aria-hidden","true")},f);E("view",{},(N,C)=>{if(C)L(N,"edition")},g)},d=(C,T,E)=>{if(c===1){E("view",{},(N,C)=>{if(C)L(N,"brief-top")},e)}},l,o=(C,T)=>{C?T("重试"):T()},n=(C,T,E)=>{C?T("刷新失败，当前显示上次读到的早报。"):T();E("button",{},(N,C)=>{if(C)L(N,"link-button");if(C)O(N,"bindclick","refresh")},o)},q=(C,T)=>{C?T("刷新"):T()},p=(C,T,E)=>{C||K||U.notice?T(Y(D.notice)):T();E("button",{},(N,C)=>{if(C)L(N,"link-button");if(C)O(N,"bindclick","refresh")},q)},m=(C,T,E)=>{if(l===1){E("view",{},(N,C)=>{if(C)L(N,"status-message")},n)}else if(l===2){E("view",{},(N,C)=>{if(C)L(N,"status-message")},p)}},r,v,y=(C)=>{},x=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"sunrise");if(C)O(N,"aria-hidden","true")},y);C?T("早报重点"):T()},w=(C,T,E)=>{if(v===1){E("view",{},(N,C)=>{if(C)L(N,"focus-heading")},x)}},z,C0=(C,T)=>{C?T("↓"):T()},B0=(C,T,E)=>{var $A=X(X(D.market).indices).length&&X(X(D.market).news).length;var $B=X(X(D.market).indices).length;C||K||!!(Z(Z(U.market,"indices"),"length")||Z(Z(U.market,"news"),"length"))||($A?undefined:!!Z(Z(U.market,"indices"),"length")||($B?undefined:undefined))?T(Y($A?"大盘与要闻":$B?"大盘概览":"市场要闻")):T();E("text",{},(N,C)=>{if(C)O(N,"aria-hidden","true")},C0)},A0=(C,T,E)=>{if(z===1){E("button",{},(N,C)=>{if(C)L(N,"link-button jump-market");if(C)O(N,"bindclick","jumpToMarket")},B0)}},u=(C,T,E,B)=>{v=D.focus&&D.showLead?1:0;B(v,w);z=D.market&&(X(X(D.report).stocks).length||X(X(D.report).sectors).length)?1:0;B(z,A0)},D0,G0=(C,H0,I0,J0,K0,L0,T,E,B)=>{var M0,O0=(C,T)=>{C||K||Z(J0,"text")?T(Y(X(H0).text)):T()},P0=(C,Q0,R0,S0,T0,U0,T,E)=>{var V0=(C,T)=>{C||K||Z(S0,"text")?T(Y(X(Q0).text)):T()};E("text",{},(N,C)=>{var $A=X(Q0).keep;if(C||K||!!Z(S0,"keep")||($A?undefined:undefined))L(N,$A?"figure":"")},V0);T0=undefined;S0=undefined},N0=(C,T,E,B,F)=>{if(M0===1){E("text",{},(N,C)=>{if(C)L(N,"focus-link");if(C)O(N,"bindclick","openFocusLink");if(C)O(N,"role","link");if(C)O(N,"tabindex","0");if(C||K||Z(J0,"kind"))R.d(N,"kind",X(H0).kind,!0);if(C||K||Z(J0,"id"))R.d(N,"id",X(H0).id,!0)},O0)}else{F(X(H0).runs,"key",C||K?undefined:Z(J0,"runs"),[...L0,"runs"],P0)}};M0=X(H0).kind?1:0;B(M0,N0);K0=undefined;J0=undefined},F0=(C,T,E,B,F)=>{F(D.focus,"key",C||K?undefined:U.focus,[0,"focus"],G0)},E0=(C,T,E)=>{if(D0===1){E("text",{},(N,C)=>{if(C)L(N,"focus-paragraph");if(C)O(N,"space","ensp")},F0)}},t=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"focus-head")},u);D0=D.focus&&D.showLead?1:0;B(D0,E0)},s=(C,T,E)=>{if(r===1){E("view",{},(N,C)=>{if(C)L(N,"brief-focus")},t)}},J0=(C,T)=>{C?T("自选股"):T()},K0=(C,T)=>{C?T("板块"):T()},L0=(C)=>{},I0=(C,T,E)=>{E("button",{},(N,C)=>{var $A=D.tab==="stocks";if(C||K||!!(U.tab||($A?undefined:undefined))||undefined)L(N,"tab "+Y($A?"active":""));var $B=D.tab==="stocks";if(C||K||!!U.tab||($B?undefined:undefined))O(N,"aria-pressed",$B?"true":"false");if(C)O(N,"bindclick","switchTab");if(C)R.d(N,"tab","stocks",!0)},J0);E("button",{},(N,C)=>{var $A=D.tab==="sectors";if(C||K||!!(U.tab||($A?undefined:undefined))||undefined)L(N,"tab "+Y($A?"active":""));var $B=D.tab==="sectors";if(C||K||!!U.tab||($B?undefined:undefined))O(N,"aria-pressed",$B?"true":"false");if(C)O(N,"bindclick","switchTab");if(C)R.d(N,"tab","sectors",!0)},K0);E("view",{},(N,C)=>{var $A=D.tab==="sectors";if(C||K||!!(U.tab||($A?undefined:undefined))||undefined)L(N,"tab-indicator "+Y($A?"tab-indicator-right":""));if(C)O(N,"aria-hidden","true")},L0)},M0=(C,T)=>{C?T("管理关注"):T()},H0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tab-pair")},I0);E("button",{},(N,C)=>{if(C)L(N,"link-button manage");if(C)O(N,"bindclick","editPreferences");if(C||K||U.tab)R.d(N,"tab",D.tab,!0)},M0)},N0,P0=(C,T)=>{C?T("正在加载早报…"):T()},S0=(C)=>{},R0=(C,T,E)=>{E("img",{},(N,C)=>{if(C)L(N,"art-print art-paper");if(C)O(N,"src","sections.jpg")},S0)},T0=(C,T)=>{C?T("早报加载失败"):T()},U0=(C,T)=>{C||K||U.error?T(Y(D.error)):T()},V0=(C,T)=>{C?T("重试"):T()},Q0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"art-clip");if(C)O(N,"aria-hidden","true")},R0);E("view",{},(N,C)=>{if(C)L(N,"state-title")},T0);E("view",{},(N,C)=>{if(C)L(N,"secondary")},U0);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindclick","refresh")},V0)},Y0=(C)=>{},X0=(C,T,E)=>{E("img",{},(N,C)=>{if(C)L(N,"art-print art-paper");if(C)O(N,"src","sections.jpg")},Y0)},Z0=(C,T)=>{C||K||U.emptyTitle?T(Y(D.emptyTitle)):T()},a0=(C,T)=>{C?T("交易日 09:00 更新，可稍后刷新。"):T()},b0=(C,T)=>{C?T("刷新"):T()},W0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"art-clip");if(C)O(N,"aria-hidden","true")},X0);E("view",{},(N,C)=>{if(C)L(N,"state-title")},Z0);E("view",{},(N,C)=>{if(C)L(N,"secondary")},a0);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindclick","refresh")},b0)},c0,g0=(C,T)=>{C?T("股票"):T()},h0=(C,T)=>{C||K||Z(U.report,"stockCloseLabel")?T(Y(X(D.report).stockCloseLabel)):T()},i0=(C,T)=>{var $A=X(D.report).stockCloseLabel==="昨收";C||K||!!Z(U.report,"stockCloseLabel")||($A?undefined:undefined)?T(Y($A?"昨涨跌幅":"涨跌幅")):T()},j0=(C)=>{},f0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"ticker")},g0);E("text",{},(N,C)=>{if(C)L(N,"quote")},h0);E("text",{},(N,C)=>{if(C)L(N,"change")},i0);E("text",{},(N,C)=>{if(C)L(N,"arrow")},j0)},k0=(C,l0,m0,n0,o0,p0,T,E)=>{var t0=(C,T)=>{C||K||Z(n0,"name")?T(Y(X(l0).name)):T()},v0,x0=(C,T)=>{C||K||Z(n0,"code")?T(Y(X(l0).code)):T()},w0=(C,T,E)=>{if(v0===1){E("text",{},(N,C)=>{if(C)L(N,"ticker-code")},x0)}},y0,A1=(C,T)=>{C||K||Z(n0,"closeDateText")?T(Y(X(l0).closeDateText)):T()},z0=(C,T,E)=>{if(y0===1){E("text",{},(N,C)=>{if(C)L(N,"feed-quote-date")},A1)}},u0=(C,T,E,B)=>{v0=X(l0).code?1:0;B(v0,w0);y0=X(l0).closeDateText&&X(l0).closeLabel!=="昨收"?1:0;B(y0,z0)},s0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"item-name")},t0);E("view",{},(N,C)=>{if(C)L(N,"ticker-meta")},u0)},C1=(C,T)=>{C||K||!!Z(n0,"closeLabel")||undefined?T(Y(Y(X(l0).closeLabel)+" ")):T()},D1=(C,T)=>{C||K||Z(n0,"closeText")?T(Y(X(l0).closeText)):T()},B1=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"quote-caption")},C1);E("text",{},(N,C)=>{if(C)L(N,"quote-value")},D1)},F1=(C,T)=>{C?T("涨跌幅 "):T()},G1=(C,T)=>{C||K||Z(n0,"changeText")?T(Y(X(l0).changeText)):T()},E1=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"quote-caption")},F1);E("text",{},(N,C)=>{if(C||K||!!Z(n0,"changeColor")||undefined)L(N,"quote-change change-value "+Y(X(l0).changeColor))},G1)},H1=(C,T)=>{var $A=X(D.report).id&&X(l0).id;C||K||!!(Z(U.report,"id")||Z(n0,"id"))||($A?undefined:undefined)?T(Y($A?"›":"")):T()},r0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"ticker")},s0);E("view",{},(N,C)=>{if(C)L(N,"quote")},B1);E("view",{},(N,C)=>{if(C)L(N,"change")},E1);E("text",{},(N,C)=>{if(C)L(N,"arrow")},H1)},I1,L1,N1=(C,T)=>{C||K||Z(n0,"outlookLabel")?T(Y(X(l0).outlookLabel)):T()},M1=(C,T,E)=>{if(L1===1){E("text",{},(N,C)=>{if(C||K||!!Z(n0,"outlookColor")||undefined)L(N,"direction "+Y(X(l0).outlookColor))},N1)}},O1,Q1=(C,R1,S1,T1,U1,V1,T,E)=>{var W1=(C,T)=>{C||K||Z(T1,"text")?T(Y(X(R1).text)):T()};E("text",{},(N,C)=>{var $A=X(R1).keep;if(C||K||!!Z(T1,"keep")||($A?undefined:undefined))L(N,$A?"figure":"")},W1);U1=undefined;T1=undefined},P1=(C,T,E,B,F)=>{if(O1===1){F(X(l0).reasonRuns,"key",C||K?undefined:Z(n0,"reasonRuns"),[...p0,"reasonRuns"],Q1)}},K1=(C,T,E,B)=>{L1=X(l0).outlookLabel!=="--"?1:0;B(L1,M1);O1=X(D.report).id&&X(l0).id?1:0;B(O1,P1)},J1=(C,T,E)=>{if(I1===1){E("view",{},(N,C)=>{if(C)L(N,"row-reason")},K1)}},R1,T1,V1=(C,T)=>{C||K||Z(n0,"reason")?T(Y(X(l0).reason)):T()},U1=(C,T,E)=>{if(T1===1){E("view",{},(N,C)=>{if(C)L(N,"row-reason")},V1)}},W1,Y1=(C,T)=>{C||K||Z(n0,"explanation")?T(Y(X(l0).explanation)):T()},X1=(C,T,E)=>{if(W1===1){E("view",{},(N,C)=>{if(C)L(N,"row-reason")},Y1)}},Z1=(C,a1,b1,c1,d1,e1,T,E)=>{var g1=(C,T)=>{C||K||Z(c1,"title")?T(Y(X(a1).title)):T()},h1,j1=(C,T)=>{C||K||U.inlineSourceAction?T(Y(D.inlineSourceAction)):T()},i1=(C,T,E)=>{if(h1===1){E("button",{},(N,C)=>{if(C)L(N,"link-button inline-copy");if(C)O(N,"catchclick","copyInlineSource");if(C||K||Z(c1,"url"))R.d(N,"url",X(a1).url,!0)},j1)}},f1=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"row-reason")},g1);h1=X(a1).url?1:0;B(h1,i1)};E("view",{},(N,C)=>{if(C)L(N,"inline-story")},f1);d1=undefined;c1=undefined},S1=(C,T,E,B,F)=>{if(R1===1){var $A=0;T1=X(l0).reason&&X(l0).reason!==X(X(X(l0).inlineSources)[$A]).title?1:0;B(T1,U1);W1=X(l0).explanation&&X(l0).explanation!==X(l0).reason?1:0;B(W1,X1);F(X(l0).inlineSources,"key",C||K?undefined:Z(n0,"inlineSources"),[...p0,"inlineSources"],Z1)}},q0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"row-main")},r0);I1=X(l0).outlookLabel!=="--"||X(D.report).id&&X(l0).id&&X(l0).displayReason?1:0;B(I1,J1);R1=!X(D.report).id||!X(l0).id?1:0;B(R1,S1)};E("view",{},(N,C)=>{var $A=X(D.report).id&&X(l0).id;if(C||K||!!(Z(U.report,"id")||Z(n0,"id")||($A?undefined:undefined))||undefined)L(N,"feed-row "+Y($A?"with-detail":""));if(C)O(N,"bindclick","openItem");var $B=X(D.report).id&&X(l0).id;if(C||K||!!(Z(U.report,"id")||Z(n0,"id"))||($B?undefined:undefined))O(N,"role",$B?"button":"group");var $C=X(D.report).id&&X(l0).id;if(C||K||!!(Z(U.report,"id")||Z(n0,"id"))||($C?undefined:undefined))O(N,"tabindex",$C?0: -1);var $D=X(l0).outlookLabel==="--";if(C||K||!!(Z(n0,"name")||Z(n0,"code")||Z(n0,"closeDateText")||Z(n0,"closeLabel")||Z(n0,"closeText")||Z(n0,"changeText")||Z(n0,"outlookLabel")||($D?undefined:Z(n0,"outlookLabel"))||Z(n0,"displayReason"))||undefined)O(N,"aria-label",X(l0).name+" "+X(l0).code+" "+X(l0).closeDateText+" "+X(l0).closeLabel+" "+X(l0).closeText+" 涨跌幅 "+X(l0).changeText+" "+($D?"":X(l0).outlookLabel)+" "+X(l0).displayReason);if(C)R.d(N,"kind","stock",!0);if(C||K||Z(n0,"id"))R.d(N,"id",X(l0).id,!0)},q0);o0=undefined;n0=undefined},e0=(C,T,E,B,F)=>{E("view",{},(N,C)=>{if(C)L(N,"feed-columns");if(C)O(N,"aria-hidden","true")},f0);F(X(D.report).stocks,"key",C||K?undefined:Z(U.report,"stocks"),[0,"report","stocks"],k0)},m0=(C,T)=>{var $A=D.hasStocks;C||K||!!U.hasStocks||($A?undefined:undefined)?T(Y($A?"本期暂无自选股数据":"还没有关注股票")):T()},n0=(C,T)=>{var $A=D.hasStocks;C||K||!!U.hasStocks||($A?undefined:undefined)?T(Y($A?"刷新":"添加自选股")):T()},l0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},m0);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");var $A=D.hasStocks;if(C||K||!!U.hasStocks||($A?undefined:undefined))O(N,"bindclick",$A?"refresh":"editPreferences")},n0)},d0=(C,T,E)=>{if(c0===1){E("view",{},(N,C)=>{if(C)L(N,"feed")},e0)}else{E("view",{},(N,C)=>{var $A=D.market;if(C||K||!!(U.market||($A?undefined:undefined))||undefined)L(N,"state "+Y($A?"quiet-state":""))},l0)}},o0,r0=(C,s0,t0,u0,v0,w0,T,E)=>{var z0=(C,T)=>{C||K||Z(u0,"name")?T(Y(X(s0).name)):T()},A1,C1=(C,T)=>{C||K||!!Z(Z(u0,"news"),"length")||undefined?T(Y(Y(X(X(s0).news).length)+" 条消息")):T()},B1=(C,T,E)=>{if(A1===1){E("text",{},(N,C)=>{if(C)L(N,"news-count")},C1)}},D1,F1=(C,T)=>{C?T("›"):T()},E1=(C,T,E)=>{if(D1===1){E("text",{},(N,C)=>{if(C)L(N,"arrow")},F1)}},y0=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"item-name")},z0);A1=X(X(s0).news).length?1:0;B(A1,B1);D1=X(D.report).id&&X(s0).id?1:0;B(D1,E1)},G1,J1=(C,K1,L1,M1,N1,O1,T,E)=>{var P1=(C,T)=>{C||K||Z(M1,"text")?T(Y(X(K1).text)):T()};E("text",{},(N,C)=>{var $A=X(K1).keep;if(C||K||!!Z(M1,"keep")||($A?undefined:undefined))L(N,$A?"figure":"")},P1);N1=undefined;M1=undefined},I1=(C,T,E,B,F)=>{F(X(s0).summaryRuns,"key",C||K?undefined:Z(u0,"summaryRuns"),[...w0,"summaryRuns"],J1)},H1=(C,T,E)=>{if(G1===1){E("view",{},(N,C)=>{if(C)L(N,"row-reason")},I1)}},K1,M1,O1=(C,T)=>{C||K||Z(u0,"summary")?T(Y(X(s0).summary)):T()},N1=(C,T,E)=>{if(M1===1){E("view",{},(N,C)=>{if(C)L(N,"row-reason")},O1)}},P1,R1=(C,T)=>{C||K||Z(u0,"explanation")?T(Y(X(s0).explanation)):T()},Q1=(C,T,E)=>{if(P1===1){E("view",{},(N,C)=>{if(C)L(N,"row-reason")},R1)}},S1=(C,T1,U1,V1,W1,X1,T,E)=>{var Z1=(C,T)=>{C||K||Z(V1,"title")?T(Y(X(T1).title)):T()},a1,c1=(C,T)=>{C||K||U.inlineSourceAction?T(Y(D.inlineSourceAction)):T()},b1=(C,T,E)=>{if(a1===1){E("button",{},(N,C)=>{if(C)L(N,"link-button inline-copy");if(C)O(N,"catchclick","copyInlineSource");if(C||K||Z(Z(V1,"source"),"url"))R.d(N,"url",X(X(T1).source).url,!0)},c1)}},Y1=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"row-reason")},Z1);a1=X(X(T1).source).url?1:0;B(a1,b1)};E("view",{},(N,C)=>{if(C)L(N,"inline-story")},Y1);W1=undefined;V1=undefined},L1=(C,T,E,B,F)=>{if(K1===1){var $A=0;M1=X(s0).summary&&X(s0).summary!==X(X(X(s0).inlineNews)[$A]).title?1:0;B(M1,N1);P1=X(s0).explanation&&X(s0).explanation!==X(s0).summary?1:0;B(P1,Q1);F(X(s0).inlineNews,"id",C||K?undefined:Z(u0,"inlineNews"),[...w0,"inlineNews"],S1)}},x0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"sector-main")},y0);G1=X(D.report).id&&X(s0).id&&X(s0).displaySummary?1:0;B(G1,H1);K1=!X(D.report).id||!X(s0).id?1:0;B(K1,L1)};E("view",{},(N,C)=>{var $A=X(D.report).id&&X(s0).id;if(C||K||!!(Z(U.report,"id")||Z(u0,"id")||($A?undefined:undefined))||undefined)L(N,"feed-row "+Y($A?"with-detail":""));if(C)O(N,"bindclick","openItem");var $B=X(D.report).id&&X(s0).id;if(C||K||!!(Z(U.report,"id")||Z(u0,"id"))||($B?undefined:undefined))O(N,"role",$B?"button":"group");var $C=X(D.report).id&&X(s0).id;if(C||K||!!(Z(U.report,"id")||Z(u0,"id"))||($C?undefined:undefined))O(N,"tabindex",$C?0: -1);if(C)R.d(N,"kind","sector",!0);if(C||K||Z(u0,"id"))R.d(N,"id",X(s0).id,!0)},x0);v0=undefined;u0=undefined},q0=(C,T,E,B,F)=>{F(X(D.report).sectors,"key",C||K?undefined:Z(U.report,"sectors"),[0,"report","sectors"],r0)},t0=(C,T)=>{var $A=D.hasSectors;C||K||!!U.hasSectors||($A?undefined:undefined)?T(Y($A?"本期暂无板块数据":"还没有关注板块")):T()},u0=(C,T)=>{var $A=D.hasSectors;C||K||!!U.hasSectors||($A?undefined:undefined)?T(Y($A?"刷新":"添加板块")):T()},s0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},t0);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");var $A=D.hasSectors;if(C||K||!!U.hasSectors||($A?undefined:undefined))O(N,"bindclick",$A?"refresh":"editPreferences");if(C)R.d(N,"tab","sectors",!0)},u0)},p0=(C,T,E)=>{if(o0===1){E("view",{},(N,C)=>{if(C)L(N,"feed")},q0)}else{E("view",{},(N,C)=>{var $A=D.market;if(C||K||!!(U.market||($A?undefined:undefined))||undefined)L(N,"state "+Y($A?"quiet-state":""))},s0)}},O0=(C,T,E,B)=>{if(N0===1){E("view",{},(N,C)=>{if(C)L(N,"state")},P0)}else if(N0===2){E("view",{},(N,C)=>{if(C)L(N,"state")},Q0)}else if(N0===3){E("view",{},(N,C)=>{if(C)L(N,"state")},W0)}else if(N0===4){c0=X(X(D.report).stocks).length?1:0;B(c0,d0)}else{o0=X(X(D.report).sectors).length?1:0;B(o0,p0)}},v0,y0,B1=(C,T)=>{C?T("大盘概览"):T()},C1,E1=(C,T)=>{C||K||Z(U.market,"closeLabel")?T(Y(X(D.market).closeLabel)):T()},D1=(C,T,E)=>{if(C1===1){E("text",{},(N,C)=>{if(C)L(N,"market-date")},E1)}},A1=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"market-heading")},B1);C1=X(X(D.market).indices).length?1:0;B(C1,D1)},z0=(C,T,E)=>{if(y0===1){E("view",{},(N,C)=>{if(C)L(N,"market-head")},A1)}},F1,I1=(C,J1,K1,L1,M1,N1,T,E)=>{var Q1,S1=(C,T)=>{C||K||!!Z(L1,"closeDateText")||undefined?T(Y(" · "+Y(X(J1).closeDateText))):T()},R1=(C,T,E)=>{if(Q1===1){E("text",{},(N,C)=>{if(C)L(N,"index-date")},S1)}},P1=(C,T,E,B)=>{C||K||Z(L1,"name")?T(Y(X(J1).name)):T();Q1=!X(D.market).sharedDate&&X(J1).closeDateText?1:0;B(Q1,R1)},U1,W1=(C,T)=>{C||K||Z(L1,"closeText")?T(Y(X(J1).closeText)):T()},V1=(C,T,E)=>{if(U1===1){E("text",{},(N,C)=>{if(C)L(N,"index-close")},W1)}},X1,Z1=(C,T)=>{C||K||Z(L1,"changeText")?T(Y(X(J1).changeText)):T()},Y1=(C,T,E)=>{if(X1===1){E("text",{},(N,C)=>{if(C||K||!!Z(L1,"changeColor")||undefined)L(N,"quote-change index-change "+Y(X(J1).changeColor))},Z1)}},T1=(C,T,E,B)=>{U1=X(J1).closeText?1:0;B(U1,V1);X1=X(J1).changeText!=="—"?1:0;B(X1,Y1)},O1=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"index-name")},P1);E("view",{},(N,C)=>{if(C)L(N,"index-values")},T1)};E("view",{},(N,C)=>{if(C)L(N,"market-index")},O1);M1=undefined;L1=undefined},H1=(C,T,E,B,F)=>{F(X(D.market).indices,"id",C||K?undefined:Z(U.market,"indices"),[0,"market","indices"],I1)},G1=(C,T,E)=>{if(F1===1){E("view",{},(N,C)=>{if(C)L(N,"market-indices")},H1)}},J1,M1=(C,T)=>{C?T("市场要闻"):T()},N1=(C,O1,P1,Q1,R1,S1,T,E,B)=>{var T1,X1=(C,T)=>{C||K||Z(Q1,"title")?T(Y(X(O1).title)):T()},Y1,b1,d1=(C,T)=>{C||K||Z(Q1,"byline")?T(Y(X(O1).byline)):T()},c1=(C,T,E)=>{if(b1===1){E("text",{},(N,C)=>{},d1)}},e1,g1=(C,T)=>{C||K||Z(Q1,"impactText")?T(Y(X(O1).impactText)):T()},f1=(C,T,E)=>{if(e1===1){E("text",{},(N,C)=>{if(C||K||!!Z(Q1,"impactColor")||undefined)L(N,"market-impact "+Y(X(O1).impactColor))},g1)}},a1=(C,T,E,B)=>{b1=X(O1).byline?1:0;B(b1,c1);e1=X(O1).impactText?1:0;B(e1,f1)},Z1=(C,T,E)=>{if(Y1===1){E("view",{},(N,C)=>{if(C)L(N,"market-news-meta")},a1)}},W1=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"market-news-title")},X1);Y1=X(O1).byline||X(O1).impactText?1:0;B(Y1,Z1)},h1,j1=(C,T)=>{C?T("›"):T()},k1=(C,T)=>{C||K||U.inlineSourceAction?T(Y(D.inlineSourceAction)):T()},i1=(C,T,E)=>{if(h1===1){E("text",{},(N,C)=>{if(C)L(N,"arrow")},j1)}else if(h1===2){E("text",{},(N,C)=>{if(C)L(N,"inline-copy")},k1)}},V1=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"market-news-copy")},W1);h1=X(D.report).id&&X(O1).id?1:X(O1).url?2:0;B(h1,i1)},U1=(C,T,E)=>{if(T1===1){E("view",{},(N,C)=>{if(C)L(N,"market-news-link");if(C)O(N,"bindclick","openMarketNews");var $A=X(D.report).id&&X(O1).id||X(O1).url;if(C||K||!!(Z(U.report,"id")||Z(Q1,"id")||Z(Q1,"url"))||($A?undefined:undefined))O(N,"role",$A?"button":"group");var $B=X(D.report).id&&X(O1).id||X(O1).url;if(C||K||!!(Z(U.report,"id")||Z(Q1,"id")||Z(Q1,"url"))||($B?undefined:undefined))O(N,"tabindex",$B?0: -1);if(C||K||Z(Q1,"id"))R.d(N,"sourceId",X(O1).id,!0);if(C||K||Z(Q1,"url"))R.d(N,"url",X(O1).url,!0)},V1)}};T1=P1<2||D.showAllMarketNews?1:0;B(T1,U1);R1=undefined;Q1=undefined},O1,Q1=(C,T)=>{var $A=D.showAllMarketNews;C||K||!!U.showAllMarketNews||($A?undefined:undefined)?T(Y($A?"收起要闻":"全部要闻")):T()},P1=(C,T,E)=>{if(O1===1){E("button",{},(N,C)=>{if(C)L(N,"link-button market-more");if(C)O(N,"bindclick","toggleMarketNews");var $A=D.showAllMarketNews;if(C||K||!!U.showAllMarketNews||($A?undefined:undefined))O(N,"aria-expanded",$A?"true":"false")},Q1)}},L1=(C,T,E,B,F)=>{E("view",{},(N,C)=>{if(C)L(N,"market-heading")},M1);F(X(D.market).news,"key",C||K?undefined:Z(U.market,"news"),[0,"market","news"],N1);O1=X(X(D.market).news).length>2?1:0;B(O1,P1)},K1=(C,T,E)=>{if(J1===1){E("view",{},(N,C)=>{var $A=X(X(D.market).indices).length;if(C||K||!!(Z(Z(U.market,"indices"),"length")||($A?undefined:undefined))||undefined)L(N,"market-news "+Y($A?"with-indices":""))},L1)}},x0=(C,T,E,B)=>{y0=X(X(D.market).indices).length?1:0;B(y0,z0);F1=X(X(D.market).indices).length?1:0;B(F1,G1);J1=X(X(D.market).news).length?1:0;B(J1,K1)},w0=(C,T,E)=>{if(v0===1){E("view",{},(N,C)=>{if(C)L(N,"market");if(C)O(N,"tabindex","-1")},x0)}},b=(C,T,E,B)=>{c=D.dateText||D.updateText?1:0;B(c,d);l=D.error&&X(D.report).hasContent?1:D.notice?2:0;B(l,m);r=D.focus&&D.showLead||D.market&&(X(X(D.report).stocks).length||X(X(D.report).sectors).length)?1:0;B(r,s);E("view",{},(N,C)=>{if(C)L(N,"tabs brief-tabs")},H0);N0=D.loading?1:D.error&&!X(D.report).hasContent?2:!X(D.report).hasContent?3:D.tab==="stocks"?4:0;B(N0,O0);v0=D.market?1:0;B(v0,w0)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"screen brief")},b);C=!1;U=Object.create(null);K=!1};A=A||{};return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})();G["pages/picker/index"]=(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U,A)=>{if(typeof R.setEventListenerWrapper==='function')R.setEventListenerWrapper(Q.C);var L=R.c,M=R.m,O=R.r,K=U===true,b=(C)=>{},d,f=(C,T)=>{C?T("保存后，早报会按你的关注更新。"):T()},i=(C,T)=>{var $A=D.activeTab==="sectors";C||K||!!U.activeTab||($A?undefined:undefined)?T(Y($A?"想关注哪些板块？":"想关注哪些股票？")):T()},j=(C,T)=>{C?T("股票和板块，至少选一项。"):T()},h=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"picker-title")},i);E("text",{},(N,C)=>{if(C)L(N,"picker-note")},j)},l=(C)=>{},k=(C,T,E)=>{E("img",{},(N,C)=>{if(C)L(N,"art-print art-paper");if(C)O(N,"src","sections.jpg")},l)},g=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"picker-copy")},h);E("view",{},(N,C)=>{if(C)L(N,"art-clip");if(C)O(N,"aria-hidden","true")},k)},e=(C,T,E)=>{if(d===1){E("view",{},(N,C)=>{if(C)L(N,"picker-intro")},f)}else{E("view",{},(N,C)=>{if(C)L(N,"picker-guide")},g)}},o=(C,p,q,r,s,t,T,E)=>{var v,x=(C,T)=>{var $A=p==="stocks";C||K||!!r||($A?U.stockCount:U.sectorCount)?T(Y($A?D.stockCount:D.sectorCount)):T()},w=(C,T,E)=>{if(v===1){E("text",{},(N,C)=>{if(C)L(N,"tab-count")},x)}},u=(C,T,E,B)=>{var $A=p==="stocks";C||K||!!r||($A?undefined:undefined)?T(Y($A?"自选股":"板块")):T();var $B=p==="stocks";v=($B?D.stockCount:D.sectorCount)?1:0;B(v,w)};E("button",{},(N,C)=>{var $A=D.activeTab===p;if(C||K||!!(U.activeTab||r||($A?undefined:undefined))||undefined)L(N,"tab "+Y($A?"active":""));var $B=D.activeTab===p;if(C||K||!!(U.activeTab||r)||($B?undefined:undefined))O(N,"aria-pressed",$B?"true":"false");if(C)O(N,"bindclick","switchTab");if(C||K||r)R.d(N,"tab",p,!0)},u);s=undefined;r=undefined},p=(C)=>{},n=(C,T,E,B,F)=>{var $A=D.editing;F($A?["stocks","sectors"]:["sectors","stocks"],"*this",C||K?undefined:!!U.editing||($A?Q.a([]):Q.a([])),null,o);E("view",{},(N,C)=>{var $C=D.editing;var $B=D.activeTab===($C?"sectors":"stocks");if(C||K||!!(U.activeTab||U.editing||($C?undefined:undefined)||($B?undefined:undefined))||undefined)L(N,"tab-indicator "+Y($B?"tab-indicator-right":""));if(C)O(N,"aria-hidden","true")},p)},q,t=(C,T)=>{C?T("›"):T()},s=(C,T,E)=>{var $A=D.sectorCount;C||K||!!U.sectorCount||($A?undefined:undefined)?T(Y($A?"继续选股票":"直接搜股票")):T();E("text",{},(N,C)=>{if(C)O(N,"aria-hidden","true")},t)},r=(C,T,E)=>{if(q===1){E("button",{},(N,C)=>{if(C)L(N,"link-button picker-shortcut");if(C)O(N,"bindclick","openStockSearch")},s)}},m=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"tab-pair")},n);q=!D.editing&&D.activeTab==="sectors"&&D.canSearchStocks&&!D.error?1:0;B(q,r)},u,w=(C,T)=>{C?T("正在加载选项…"):T()},y=(C,T)=>{C?T("加载失败"):T()},z=(C,T)=>{C||K||U.error?T(Y(D.error)):T()},A0=(C,T)=>{C?T("重试"):T()},x=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},y);E("view",{},(N,C)=>{if(C)L(N,"secondary")},z);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindclick","loadOptions")},A0)},B0,E0=(C)=>{},F0=(C)=>{},G0,I0=(C,T)=>{C?T("×"):T()},H0=(C,T,E)=>{if(G0===1){E("button",{},(N,C)=>{if(C)L(N,"clear-search");if(C)O(N,"bindclick","clearSearch");if(C)O(N,"aria-label","清除搜索")},I0)}},D0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"search-icon")},E0);E("input",{},(N,C)=>{if(C)L(N,"search-input");var $A=D.activeTab==="stocks";if(C||K||!!U.activeTab||($A?undefined:undefined))O(N,"aria-label",$A?"搜索股票名称或代码":"搜索板块名称");if(C||K||U.query)O(N,"value",D.query);if(C||K||U.searchFocused)O(N,"focus",D.searchFocused);if(C)O(N,"bindblur","blurSearch");var $B=D.activeTab==="stocks";if(C||K||!!U.activeTab||($B?undefined:undefined))O(N,"placeholder",$B?"搜索股票名称或代码":"搜索板块名称");if(C)O(N,"placeholder-class","search-placeholder");if(C)O(N,"confirm-type","search")},F0);G0=D.query?1:0;B(G0,H0)},C0=(C,T,E)=>{if(B0===1){E("view",{},(N,C)=>{if(C)L(N,"search")},D0)}},J0,M0=(C,N0,O0,P0,Q0,R0,T,E)=>{var T0,W0=(C)=>{},V0=(C,T,E)=>{E("img",{},(N,C)=>{if(C||K||!!Z(P0,"art")||undefined)L(N,"art-print art-"+Y(X(N0).art||"paper"));if(C)O(N,"src","sections.jpg")},W0)},U0=(C,T,E)=>{if(T0===1){E("view",{},(N,C)=>{if(C)L(N,"art-clip");if(C)O(N,"aria-hidden","true")},V0)}},Y0=(C,T)=>{C||K||Z(P0,"name")?T(Y(X(N0).name)):T()},Z0,b0=(C,T)=>{C||K||!!(Z(P0,"examples")||Z(P0,"code"))||undefined?T(Y(X(N0).examples||X(N0).code)):T()},a0=(C,T,E)=>{if(Z0===1){E("text",{},(N,C)=>{if(C)L(N,"choice-code")},b0)}},X0=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"choice-name")},Y0);Z0=X(N0).code||X(N0).examples?1:0;B(Z0,a0)},c0=(C)=>{},S0=(C,T,E,B)=>{T0=D.activeTab==="sectors"&&D.hasArtwork?1:0;B(T0,U0);E("view",{},(N,C)=>{if(C)L(N,"choice-copy")},X0);E("view",{},(N,C)=>{var $A=X(N0).selected;if(C||K||!!(Z(P0,"selected")||($A?undefined:undefined))||undefined)L(N,"checkmark "+Y($A?"checked":""));if(C)O(N,"aria-hidden","true")},c0)};E("view",{},(N,C)=>{if(C)L(N,"choice");if(C)O(N,"bindclick","toggle");if(C)O(N,"hover-class","choice-pressed");if(C)O(N,"role","button");if(C)O(N,"tabindex","0");var $A=X(N0).selected;if(C||K||!!Z(P0,"selected")||($A?undefined:undefined))O(N,"aria-pressed",$A?"true":"false");var $B=X(N0).code;var $C=X(N0).examples;if(C||K||!!(Z(P0,"name")||Z(P0,"code")||($B?!!Z(P0,"code")||undefined:undefined)||Z(P0,"examples")||($C?!!Z(P0,"examples")||undefined:undefined))||undefined)O(N,"aria-label",X(N0).name+($B?" "+X(N0).code:"")+($C?"，例如"+X(N0).examples:""));if(C||K||Z(P0,"id"))R.d(N,"id",X(N0).id,!0);if(C||K||U.activeTab)R.d(N,"tab",D.activeTab,!0)},S0);Q0=undefined;P0=undefined},L0=(C,T,E,B,F)=>{F(D.items,"id",C||K?undefined:U.items,[0,"items"],M0)},O0=(C,T)=>{var $A=D.activeTab==="stocks";C||K||!!U.activeTab||($A?undefined:undefined)?T(Y($A?"股票目录暂未返回":"板块目录暂未返回")):T()},P0=(C,T)=>{C?T("重新加载"):T()},N0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},O0);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindclick","loadOptions")},P0)},R0=(C,T)=>{var $A=D.activeTab==="stocks";C||K||!!U.activeTab||($A?undefined:undefined)?T(Y($A?"没找到相关股票":"没找到相关板块")):T()},S0,U0=(C,T)=>{var $A=D.activeTab==="stocks";C||K||!!U.activeTab||($A?undefined:undefined)?T(Y($A?"试试股票简称或六位代码":"试试更短的板块名称")):T()},T0=(C,T,E)=>{if(S0===1){E("view",{},(N,C)=>{if(C)L(N,"secondary")},U0)}},Q0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},R0);S0=D.query?1:0;B(S0,T0)},K0=(C,T,E)=>{if(J0===1){E("view",{},(N,C)=>{var $A=D.activeTab==="sectors"&&D.hasArtwork;if(C||K||!!(U.activeTab||U.hasArtwork||($A?undefined:undefined))||undefined)L(N,"choices "+Y($A?"illustrated":""))},L0)}else if(J0===2){E("view",{},(N,C)=>{if(C)L(N,"state")},N0)}else{E("view",{},(N,C)=>{if(C)L(N,"state")},Q0)}},v=(C,T,E,B)=>{if(u===1){E("view",{},(N,C)=>{if(C)L(N,"state")},w)}else if(u===2){E("view",{},(N,C)=>{if(C)L(N,"state")},x)}else{B0=!D.catalogEmpty?1:0;B(B0,C0);J0=X(D.items).length?1:D.catalogEmpty?2:0;B(J0,K0)}},c=(C,T,E,B)=>{d=D.editing?1:0;B(d,e);E("view",{},(N,C)=>{if(C)L(N,"tabs picker-tabs")},m);u=D.loading?1:D.error?2:0;B(u,v)},W0,Y0=(C,T)=>{C||K||!!U.total||undefined?T(Y("查看已选（"+Y(D.total)+"）")):T()},Z0=(C,T)=>{C?T("尚未选择"):T()},X0=(C,T,E)=>{if(W0===1){E("button",{},(N,C)=>{if(C)L(N,"selected-line selected-trigger");if(C)O(N,"bindclick","openSelected");if(C||K||!!(U.loading||U.saving||U.error)||undefined)O(N,"disabled",!!(D.loading||D.saving||!!D.error));if(C||K||!!(U.stockCount||U.sectorCount)||undefined)O(N,"aria-label","查看已选关注，"+Y(D.stockCount)+" 只股票，"+Y(D.sectorCount)+" 个板块");if(C)O(N,"aria-haspopup","dialog")},Y0)}else{E("view",{},(N,C)=>{if(C)L(N,"selected-line")},Z0)}},a0=(C,T)=>{var $A=D.editing;C||K||!!U.editing||($A?undefined:undefined)?T(Y($A?"保存关注":"开始看早报")):T()},V0=(C,T,E,B)=>{W0=D.total?1:0;B(W0,X0);E("button",{},(N,C)=>{if(C)L(N,"button-primary picker-save");if(C||K||!!(U.total||U.loading||U.saving||U.error)||undefined)O(N,"disabled",!!(!D.total||D.loading||D.saving||D.error));if(C||K||U.saving)O(N,"loading",D.saving);if(C)O(N,"bindclick","save")},a0)},b0,d0=(C)=>{},h0=(C,T)=>{C||K||U.total?T(Y(D.total)):T()},g0=(C,T,E)=>{C?T("已选关注"):T();E("text",{},(N,C)=>{if(C)L(N,"tab-count")},h0)},i0=(C,T)=>{C?T("返回选择"):T()},f0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"selected-title")},g0);E("button",{},(N,C)=>{if(C)L(N,"link-button selected-action");if(C)O(N,"bindclick","closeSelected")},i0)},k0=(C,l0,m0,n0,o0,p0,T,E)=>{var s0=(C,T)=>{C||K||Z(n0,"name")?T(Y(X(l0).name)):T()},t0=(C,T)=>{var $A=X(l0).tab==="stocks";C||K||!!Z(n0,"tab")||($A?!!Z(n0,"code")||undefined:undefined)?T(Y($A?X(l0).code||"股票":"板块")):T()},r0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"choice-name")},s0);E("text",{},(N,C)=>{if(C)L(N,"choice-code")},t0)},u0=(C,T)=>{C?T("移除"):T()},q0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"choice-copy")},r0);E("button",{},(N,C)=>{if(C)L(N,"link-button selected-action remove-selection");if(C)O(N,"bindclick","removeSelected");if(C||K||!!Z(n0,"name")||undefined)O(N,"aria-label","移除"+Y(X(l0).name));if(C||K||Z(n0,"tab"))R.d(N,"tab",X(l0).tab,!0);if(C||K||Z(n0,"id"))R.d(N,"id",X(l0).id,!0)},u0)};E("view",{},(N,C)=>{if(C)L(N,"selected-row")},q0);o0=undefined;n0=undefined},j0=(C,T,E,B,F)=>{F(D.selectedItems,"key",C||K?undefined:U.selectedItems,[0,"selectedItems"],k0)},e0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"selected-head")},f0);E("scroll-view",{},(N,C)=>{if(C)L(N,"selected-list");if(C)O(N,"scroll-y",true)},j0)},c0=(C,T,E)=>{if(b0===1){E("view",{},(N,C)=>{if(C)L(N,"selected-backdrop");if(C)O(N,"bindclick","closeSelected");if(C)O(N,"aria-hidden","true")},d0);E("view",{},(N,C)=>{if(C)L(N,"selected-sheet");if(C)O(N,"role","dialog");if(C)O(N,"aria-modal","true");if(C)O(N,"aria-label","已选关注")},e0)}},a=(C,T,E,B)=>{E("page-meta",{},(N,C)=>{var $A=X(D.selectedItems).length;if(C||K||!!Z(U.selectedItems,"length")||($A?undefined:undefined))O(N,"page-style",$A?"overflow: hidden;":"")},b);E("view",{},(N,C)=>{if(C)L(N,"screen picker")},c);E("view",{},(N,C)=>{if(C)L(N,"picker-footer")},V0);b0=X(D.selectedItems).length?1:0;B(b0,c0);C=!1;U=Object.create(null);K=!1};A=A||{};return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})();G["pages/detail/index"]=(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U,A)=>{if(typeof R.setEventListenerWrapper==='function')R.setEventListenerWrapper(Q.C);var L=R.c,M=R.m,O=R.r,K=U===true,c,e=(C,T)=>{C?T("正在加载详情…"):T()},g=(C,T)=>{C||K||!!U.error||undefined?T(Y(D.error||"这条早报暂不可见")):T()},h,j=(C,T)=>{C?T("重试"):T()},i=(C,T,E)=>{if(h===1){E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindclick","load")},j)}},k=(C,T)=>{C?T("返回早报"):T()},f=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},g);h=D.error&&D.kind?1:0;B(h,i);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindclick","goBack")},k)},n,q=(C,T)=>{C||K||!!(U.dateText||U.updateText)||undefined?T(Y(Y(D.dateText)+" "+Y(D.updateText))):T()},p=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"overline")},q)},o=(C,T,E)=>{if(n===1){E("view",{},(N,C)=>{if(C)L(N,"detail-meta")},p)}},s=(C,T)=>{C||K||Z(U.item,"name")?T(Y(X(D.item).name)):T()},t,v=(C,T)=>{C||K||Z(U.item,"code")?T(Y(X(D.item).code)):T()},u=(C,T,E)=>{if(t===1){E("text",{},(N,C)=>{if(C)L(N,"detail-code")},v)}},r=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"title detail-title")},s);t=D.kind==="stock"&&X(D.item).code?1:0;B(t,u)},m=(C,T,E,B)=>{n=D.dateText||D.updateText?1:0;B(n,o);E("view",{},(N,C)=>{if(C)L(N,"detail-name")},r)},w,z=(C)=>{},y=(C,T,E)=>{E("img",{},(N,C)=>{if(C||K||!!U.art||undefined)L(N,"art-print art-"+Y(D.art));if(C)O(N,"src","sections.jpg")},z)},x=(C,T,E)=>{if(w===1){E("view",{},(N,C)=>{if(C)L(N,"art-clip");if(C)O(N,"aria-hidden","true")},y)}},l=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"detail-heading-copy")},m);w=D.art?1:0;B(w,x)},A0,D0=(C,T)=>{C||K||Z(U.item,"closeLabel")?T(Y(X(D.item).closeLabel)):T()},E0,G0=(C,T)=>{C||K||Z(U.item,"closeText")?T(Y(X(D.item).closeText)):T()},F0=(C,T,E)=>{if(E0===1){E("text",{},(N,C)=>{if(C)L(N,"stock-quote")},G0)}},H0,J0=(C,T)=>{C||K||Z(U.item,"changeText")?T(Y(X(D.item).changeText)):T()},I0=(C,T,E)=>{if(H0===1){E("text",{},(N,C)=>{if(C||K||!!Z(U.item,"changeColor")||undefined)L(N,"quote-change stock-change "+Y(X(D.item).changeColor))},J0)}},C0=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"muted")},D0);E0=X(D.item).closeText!=="—"?1:0;B(E0,F0);H0=X(D.item).changeText!=="—"?1:0;B(H0,I0)},B0=(C,T,E)=>{if(A0===1){E("view",{},(N,C)=>{if(C)L(N,"stock-meta")},C0)}},K0,N0,P0=(C,T)=>{C||K||!!Z(U.item,"priceSource")||undefined?T(Y(" · "+Y(X(D.item).priceSource))):T()},O0=(C,T,E)=>{if(N0===1){E("text",{},(N,C)=>{},P0)}},M0=(C,T,E,B)=>{C||K||!!Z(U.item,"closeDate")||undefined?T(Y("\n      收盘日期 "+Y(X(D.item).closeDate))):T();N0=X(D.item).priceSource?1:0;B(N0,O0)},L0=(C,T,E)=>{if(K0===1){E("view",{},(N,C)=>{if(C)L(N,"quote-date")},M0)}},Q0,U0,W0=(C,T)=>{C||K||Z(U.item,"outlookLabel")?T(Y(X(D.item).outlookLabel)):T()},V0=(C,T,E)=>{if(U0===1){E("text",{},(N,C)=>{if(C||K||!!Z(U.item,"outlookColor")||undefined)L(N,"direction "+Y(X(D.item).outlookColor))},W0)}},T0=(C,T,E,B)=>{var $A=D.kind==="sector";C||K||!!U.kind||($A?undefined:undefined)?T(Y($A?"板块要点":"盘前要点")):T();U0=D.kind==="stock"&&X(D.item).outlookLabel!=="--"?1:0;B(U0,V0)},X0,a0=(C,b0,c0,d0,e0,f0,T,E)=>{var g0=(C,T)=>{C||K||Z(d0,"text")?T(Y(X(b0).text)):T()};E("text",{},(N,C)=>{var $A=X(b0).keep;if(C||K||!!Z(d0,"keep")||($A?undefined:undefined))L(N,$A?"figure":"")},g0);e0=undefined;d0=undefined},Z0=(C,T,E,B,F)=>{F(D.leadRuns,"key",C||K?undefined:U.leadRuns,[0,"leadRuns"],a0)},Y0=(C,T,E)=>{if(X0===1){E("view",{},(N,C)=>{if(C)L(N,"lead")},Z0)}},b0,d0=(C,T)=>{C||K||Z(U.item,"explanation")?T(Y(X(D.item).explanation)):T()},c0=(C,T,E)=>{if(b0===1){E("view",{},(N,C)=>{if(C)L(N,"explanation")},d0)}},S0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"section-title")},T0);X0=X(D.item).showLead&&X(D.item).lead?1:0;B(X0,Y0);b0=X(D.item).explanation?1:0;B(b0,c0)},R0=(C,T,E)=>{if(Q0===1){E("view",{},(N,C)=>{if(C)L(N,"detail-section detail-focus")},S0)}},e0,h0=(C,T)=>{C||K||Z(Z(U.item,"marketSnapshot"),"label")?T(Y(X(X(D.item).marketSnapshot).label)):T()},i0,k0=(C,T)=>{var $A=X(X(D.item).marketSnapshot).sharedDate&&X(X(D.item).marketSnapshot).publisher;C||K||!!(Z(Z(U.item,"marketSnapshot"),"sharedDate")||Z(Z(U.item,"marketSnapshot"),"sharedDate")||Z(Z(U.item,"marketSnapshot"),"publisher")||($A?undefined:undefined)||Z(Z(U.item,"marketSnapshot"),"publisher"))||undefined?T(Y(Y(X(X(D.item).marketSnapshot).sharedDate)+Y($A?" · ":"")+Y(X(X(D.item).marketSnapshot).publisher))):T()},j0=(C,T,E)=>{if(i0===1){E("view",{},(N,C)=>{if(C)L(N,"quote-date")},k0)}},m0=(C,n0,o0,p0,q0,r0,T,E)=>{var u0=(C,T)=>{C||K||Z(p0,"name")?T(Y(X(n0).name)):T()},v0,y0,A1=(C,T)=>{var $A=X(n0).code;C||K||!!(Z(p0,"code")||($A?undefined:undefined)||Z(p0,"closeDateText"))||undefined?T(Y(Y($A?" · ":"")+Y(X(n0).closeDateText))):T()},z0=(C,T,E)=>{if(y0===1){E("text",{},(N,C)=>{},A1)}},x0=(C,T,E,B)=>{C||K||Z(p0,"code")?T(Y(X(n0).code)):T();y0=!X(X(D.item).marketSnapshot).sharedDate&&X(n0).closeDateText?1:0;B(y0,z0)},w0=(C,T,E)=>{if(v0===1){E("view",{},(N,C)=>{if(C)L(N,"source-meta")},x0)}},t0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"source-title")},u0);v0=X(n0).code||!X(X(D.item).marketSnapshot).sharedDate&&X(n0).closeDateText?1:0;B(v0,w0)},B1,D1=(C,T)=>{C||K||Z(p0,"closeText")?T(Y(X(n0).closeText)):T()},C1=(C,T,E)=>{if(B1===1){E("text",{},(N,C)=>{if(C)L(N,"stock-quote")},D1)}},E1,H1=(C,T)=>{C||K||Z(p0,"changeText")?T(Y(X(n0).changeText)):T()},G1=(C,T,E)=>{E("text",{},(N,C)=>{if(C||K||!!Z(p0,"changeColor")||undefined)L(N,"quote-change stock-change "+Y(X(n0).changeColor))},H1)},F1=(C,T,E)=>{if(E1===1){E("view",{},(N,C)=>{if(C)L(N,"representative-change")},G1)}},s0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"source-text")},t0);B1=X(n0).closeText!=="—"?1:0;B(B1,C1);E1=X(n0).changeText!=="—"?1:0;B(E1,F1)};E("view",{},(N,C)=>{if(C)L(N,"source source-link representative-stock")},s0);q0=undefined;p0=undefined},l0=(C,T,E,B,F)=>{F(X(X(D.item).marketSnapshot).stocks,"key",C||K?undefined:Z(Z(U.item,"marketSnapshot"),"stocks"),[0,"item","marketSnapshot","stocks"],m0)},g0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"section-title")},h0);i0=X(X(D.item).marketSnapshot).sharedDate||X(X(D.item).marketSnapshot).publisher?1:0;B(i0,j0);E("view",{},(N,C)=>{if(C)L(N,"source-list")},l0)},f0=(C,T,E)=>{if(e0===1){E("view",{},(N,C)=>{if(C)L(N,"detail-section")},g0)}},n0=(C,o0,p0,q0,r0,s0,T,E,B)=>{var t0,w0=(C,T)=>{C||K||Z(q0,"title")?T(Y(X(o0).title)):T()},y0=(C,z0,A1,B1,C1,D1,T,E)=>{var G1=(C,T)=>{C||K||Z(B1,"title")?T(Y(X(z0).title)):T()},H1,J1=(C,T)=>{C||K||Z(Z(B1,"source"),"byline")?T(Y(X(X(z0).source).byline)):T()},I1=(C,T,E)=>{if(H1===1){E("view",{},(N,C)=>{if(C)L(N,"source-meta")},J1)}},K1,M1=(C,T)=>{C||K||Z(B1,"summary")?T(Y(X(z0).summary)):T()},L1=(C,T,E)=>{if(K1===1){E("view",{},(N,C)=>{if(C)L(N,"news-summary")},M1)}},F1=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"source-title")},G1);H1=X(X(z0).source).byline?1:0;B(H1,I1);K1=X(z0).summary?1:0;B(K1,L1)},N1,P1=(C,T)=>{C?T("›"):T()},O1=(C,T,E)=>{if(N1===1){E("text",{},(N,C)=>{if(C)L(N,"arrow")},P1)}},E1=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"source-text")},F1);N1=X(X(z0).source).id?1:0;B(N1,O1)};E("view",{},(N,C)=>{if(C)L(N,"source source-link");if(C)O(N,"bindclick","openSource");var $A=X(X(z0).source).id;if(C||K||!!Z(Z(B1,"source"),"id")||($A?undefined:undefined))O(N,"role",$A?"button":"group");var $B=X(X(z0).source).id;if(C||K||!!Z(Z(B1,"source"),"id")||($B?undefined:undefined))O(N,"tabindex",$B?0: -1);if(C||K||Z(Z(B1,"source"),"id"))R.d(N,"sourceId",X(X(z0).source).id,!0)},E1);C1=undefined;B1=undefined},x0=(C,T,E,B,F)=>{F(X(o0).rows,"id",C||K?undefined:Z(q0,"rows"),[...s0,"rows"],y0)},v0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"section-title")},w0);E("view",{},(N,C)=>{if(C)L(N,"source-list")},x0)},u0=(C,T,E)=>{if(t0===1){E("view",{},(N,C)=>{if(C)L(N,"detail-section")},v0)}};t0=X(X(o0).rows).length?1:0;B(t0,u0);r0=undefined;q0=undefined},o0,r0=(C,T)=>{C?T("相关自选股"):T()},t0=(C,u0,v0,w0,x0,y0,T,E)=>{var A1=(C,T)=>{C||K||Z(w0,"name")?T(Y(X(u0).name)):T()},B1=(C,T)=>{C||K||Z(w0,"code")?T(Y(X(u0).code)):T()},C1=(C,T)=>{C?T("›"):T()},z0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"source-title")},A1);E("text",{},(N,C)=>{if(C)L(N,"source-meta after-title")},B1);E("text",{},(N,C)=>{if(C)L(N,"arrow")},C1)};E("button",{},(N,C)=>{if(C)L(N,"related-stock source");if(C)O(N,"bindclick","openStock");if(C||K||Z(w0,"id"))R.d(N,"id",X(u0).id,!0)},z0);x0=undefined;w0=undefined},s0=(C,T,E,B,F)=>{F(X(D.item).relatedStocks,"id",C||K?undefined:Z(U.item,"relatedStocks"),[0,"item","relatedStocks"],t0)},q0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"section-title")},r0);E("view",{},(N,C)=>{if(C)L(N,"source-list")},s0)},p0=(C,T,E)=>{if(o0===1){E("view",{},(N,C)=>{if(C)L(N,"detail-section")},q0)}},d=(C,T,E,B,F)=>{if(c===1){E("view",{},(N,C)=>{if(C)L(N,"state")},e)}else if(c===2){E("view",{},(N,C)=>{if(C)L(N,"state")},f)}else{E("view",{},(N,C)=>{if(C)L(N,"detail-heading")},l);A0=D.kind==="stock"&&(X(D.item).closeText!=="—"||X(D.item).changeText!=="—")?1:0;B(A0,B0);K0=D.kind==="stock"&&X(D.item).closeDate?1:0;B(K0,L0);Q0=X(D.item).showLead||D.kind==="stock"&&X(D.item).outlookLabel!=="--"?1:0;B(Q0,R0);e0=D.kind==="sector"&&X(D.item).marketSnapshot&&X(X(X(D.item).marketSnapshot).stocks).length?1:0;B(e0,f0);F(X(D.item).sourceGroups,"title",C||K?undefined:Z(U.item,"sourceGroups"),[0,"item","sourceGroups"],n0);o0=D.kind==="sector"&&X(X(D.item).relatedStocks).length?1:0;B(o0,p0)}},b=(C,T,E,B)=>{c=D.loading?1:D.error||!D.item?2:0;B(c,d)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"screen detail")},b);C=!1;U=Object.create(null);K=!1};A=A||{};return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})();G["pages/source/index"]=(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U,A)=>{if(typeof R.setEventListenerWrapper==='function')R.setEventListenerWrapper(Q.C);var L=R.c,M=R.m,O=R.r,K=U===true,c,e=(C,T)=>{C?T("正在加载消息…"):T()},g=(C,T)=>{C||K||U.error?T(Y(D.error)):T()},h=(C,T)=>{C?T("重试"):T()},f=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},g);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindclick","load")},h)},i=(C,T)=>{C||K||!!Z(U.entry,"category")||undefined?T(Y(X(D.entry).category||"参考消息")):T()},j=(C,T)=>{C||K||Z(U.entry,"title")?T(Y(X(D.entry).title)):T()},k,m=(C,T)=>{C||K||Z(U.entry,"byline")?T(Y(X(D.entry).byline)):T()},l=(C,T,E)=>{if(k===1){E("view",{},(N,C)=>{if(C)L(N,"article-byline")},m)}},n,q=(C,T)=>{C?T("复制原文链接"):T()},p=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"link-button article-copy");if(C)O(N,"bindclick","copySource")},q)},o=(C,T,E)=>{if(n===1){E("view",{},(N,C)=>{if(C)L(N,"article-actions")},p)}},r,t=(C,T)=>{C||K||Z(U.entry,"summary")?T(Y(X(D.entry).summary)):T()},s=(C,T,E)=>{if(r===1){E("view",{},(N,C)=>{if(C)L(N,"article-intro")},t)}},u,x=(C,y,z,A0,B0,C0,T,E)=>{var E0=(C,T)=>{C||K||Z(A0,"label")?T(Y(X(y).label)):T()},F0=(C,T)=>{C||K||Z(A0,"value")?T(Y(X(y).value)):T()},D0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"fact-label")},E0);E("text",{},(N,C)=>{if(C)L(N,"fact-value")},F0)};E("view",{},(N,C)=>{if(C)L(N,"fact")},D0);B0=undefined;A0=undefined},w=(C,T,E,B,F)=>{F(X(D.entry).facts,"label",C||K?undefined:Z(U.entry,"facts"),[0,"entry","facts"],x)},v=(C,T,E)=>{if(u===1){E("view",{},(N,C)=>{if(C)L(N,"facts")},w)}},d=(C,T,E,B)=>{if(c===1){E("view",{},(N,C)=>{if(C)L(N,"state")},e)}else if(c===2){E("view",{},(N,C)=>{if(C)L(N,"state")},f)}else if(c===3){E("view",{},(N,C)=>{if(C)L(N,"overline article-category")},i);E("view",{},(N,C)=>{if(C)L(N,"title article-title")},j);k=X(D.entry).byline?1:0;B(k,l);n=X(D.entry).url?1:0;B(n,o);r=X(D.entry).summary?1:0;B(r,s);u=X(X(D.entry).facts).length?1:0;B(u,v)}},b=(C,T,E,B)=>{c=D.loading?1:D.error?2:D.entry?3:0;B(c,d)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"screen article")},b);C=!1;U=Object.create(null);K=!1};A=A||{};return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})();return G})();
const factories = {
"services/config": function(module) {
module.exports = serviceConfig
},
"pages/brief/index": function(module) {
const api = load("services/api")
const { nextReleaseAt, publishedAt, reportDateAt } = load("utils/time")
const { readingRuns, detailUrl, sourceUrl, sourceLink, copySourceLink } = load("utils/presentation")
const { reportRecord, rememberReport } = load("utils/report")

function selectedIds(ids) {
  return Array.isArray(ids) ? ids.filter(id => typeof id === 'string' && id.trim()).sort() : []
}

function isOlderEdition(report, now) {
  return Boolean(!api.isDemo && report && report.date && report.date < reportDateAt(now))
}

function openInlineSource(url) {
  if (!sourceLink(url)) return
  if (typeof wx.openExternalSource === 'function') wx.openExternalSource(url)
  else copySourceLink(url)
}

Page({
  data: {
    tab: 'stocks',
    loading: true,
    error: '',
    report: null,
    hasStocks: false,
    hasSectors: false,
    focus: null,
    market: null,
    showAllMarketNews: false,
    dateText: '',
    updateText: '',
    notice: '',
    emptyTitle: '',
    inlineSourceAction: typeof wx.openExternalSource === 'function' ? '打开原文' : '复制链接'
  },

  onShow() {
    return this.refresh()
  },

  onHide() {
    this.inFlight = null
    clearTimeout(this.refreshTimer)
  },

  onUnload() {
    this.onHide()
  },

  onPullDownRefresh() {
    this.refresh().finally(() => wx.stopPullDownRefresh())
  },

  refresh() {
    if (this.inFlight) return this.inFlight.promise
    const request = {}
    this.inFlight = request
    request.promise = this.loadBrief(request).finally(() => {
      if (this.inFlight === request) {
        this.inFlight = null
        this.scheduleRefresh()
      }
    })
    return request.promise
  },

  async loadBrief(request) {
    try {
      const profile = await api.getProfile()
      if (this.inFlight !== request) return
      if (profile === null) {
        rememberReport(null)
        wx.redirectTo({ url: '/pages/picker/index' })
        return
      }
      if (!profile || (!Array.isArray(profile.stockIds) && !Array.isArray(profile.sectorIds))) {
        throw new Error('暂未取得关注设置，请刷新重试。')
      }
      const stockIds = selectedIds(profile.stockIds)
      const sectorIds = selectedIds(profile.sectorIds)
      const preferenceKey = JSON.stringify([stockIds, sectorIds])
      if (this.preferenceKey !== preferenceKey) {
        this.preferenceKey = preferenceKey
        rememberReport(null)
        if (this.data.report) {
          this.setData({ loading: true, report: null, market: null, focus: null, notice: '', dateText: '', updateText: '' })
        }
      }
      const latest = await api.getLatestBrief()
      if (this.inFlight !== request) return
      const incoming = reportRecord(latest, api.isDemo)
      const previous = this.data.report
      const retained = Boolean(previous && previous.hasContent && (!incoming || !incoming.hasContent ||
        (previous.date && incoming.date && incoming.date < previous.date)))
      const report = retained ? previous : incoming
      const market = report && report.market
      const sameEdition = report && previous && report.id && report.id === previous.id
      const hasStocks = Boolean(stockIds.length)
      const hasSectors = Boolean(sectorIds.length)
      const startWithSectors = !this.profileLoaded && !this.tabSelected && !hasStocks && hasSectors
      this.profileLoaded = true
      const [dateLabel, weekday] = (report && report.dateText || '').split(' · ')
      const focus = report && report.lead && report.lead.map(part =>
        part.kind ? part : { ...part, runs: readingRuns(part.text) })
      const repeatedHeadline = focus && focus.length === 1 && market && market.news.length &&
        focus[0].text === market.news[0].title && !report.stocks.length && !report.sectors.length
      rememberReport(report)
      this.setData({
        loading: false,
        error: '',
        report,
        hasStocks,
        hasSectors,
        tab: startWithSectors ? 'sectors' : this.data.tab,
        dateLabel,
        weekday: weekday || '',
        focus,
        showLead: Boolean(focus && !repeatedHeadline),
        market,
        showAllMarketNews: Boolean(sameEdition && this.data.showAllMarketNews),
        dateText: report ? report.dateText : '',
        updateText: report ? report.updateText : '',
        notice: report && report.hasContent && isOlderEdition(report) ? '本期早报暂未取得，当前显示上一份可用早报。'
          : retained ? '暂未取得更新，当前显示上次读到的早报。' : '',
        emptyTitle: incoming ? '本期暂无可显示内容' : latest === null ? '早报暂未取得' : '早报数据暂不可用'
      })
    } catch (error) {
      if (this.inFlight === request) {
        this.setData({ loading: false, error: error.message || '早报暂时无法加载，请重试。' })
      }
    }
  },

  scheduleRefresh() {
    clearTimeout(this.refreshTimer)
    const now = Date.now()
    const next = nextReleaseAt(now)
    const currentDate = reportDateAt(now)
    const justAfterPublication = now - Date.parse(publishedAt(currentDate)) < 10 * 60000
    const report = this.data.report
    const waiting = !report || !report.hasContent || isOlderEdition(report, now) || this.data.notice || this.data.error
    const delay = waiting && justAfterPublication ? 60000 : next - now
    this.refreshTimer = setTimeout(() => this.refresh(), delay + 250)
  },

  switchTab(event) {
    this.tabSelected = true
    this.setData({ tab: event.currentTarget.dataset.tab })
  },

  editPreferences(event) {
    const tab = event.currentTarget.dataset.tab
    wx.navigateTo({ url: '/pages/picker/index?mode=edit' + (tab === 'sectors' ? '&tab=sectors' : '') })
  },

  openItem(event) {
    const { kind, id } = event.currentTarget.dataset
    if (!kind || !id || !this.data.report || !this.data.report.id) return
    wx.navigateTo({ url: detailUrl(kind, this.data.report.id, id) })
  },

  openFocusLink(event) {
    const { kind, id } = event.currentTarget.dataset
    if (!kind || !id || !this.data.report || !this.data.report.id) return
    const reportId = this.data.report.id
    const url = kind === 'market' ? sourceUrl('market', reportId, id) : detailUrl(kind, reportId, id)
    wx.navigateTo({ url })
  },

  openMarketNews(event) {
    const { sourceId, url } = event.currentTarget.dataset
    const report = this.data.report
    if (!report) return
    if (report.id && sourceId) wx.navigateTo({ url: sourceUrl('market', report.id, sourceId) })
    else openInlineSource(url)
  },

  copyInlineSource(event) {
    openInlineSource(event.currentTarget.dataset.url)
  },

  jumpToMarket() {
    if (this.data.market) wx.pageScrollTo({ selector: '.market', duration: 0 })
  },

  toggleMarketNews() {
    this.setData({ showAllMarketNews: !this.data.showAllMarketNews })
  }
})

},
"services/api": function(module) {
const config = load("services/config")
const demo = load("services/demo")

const isDemo = config.mode === 'demo'
let initialized = false

async function invoke(action, data) {
  if (isDemo) return demo[action](data)

  if (config.mode !== 'cloud' || !config.cloudEnvId || !wx.cloud) {
    throw new Error('暂时无法连接早报服务，请检查小程序云开发配置。')
  }
  if (!initialized) {
    wx.cloud.init({ env: config.cloudEnvId })
    initialized = true
  }
  const { result } = await wx.cloud.callFunction({
    name: config.cloudFunctionName,
    data: { action, payload: data }
  })
  if (!result || result.ok !== true || !Object.prototype.hasOwnProperty.call(result, 'data')) {
    throw new Error((result && result.message) || '服务暂时不可用，请稍后重试。')
  }
  return result.data
}

module.exports = {
  isDemo,
  getCatalog: () => invoke('getCatalog'),
  getProfile: () => invoke('getProfile'),
  savePreferences: selection => invoke('savePreferences', selection),
  getLatestBrief: () => invoke('getLatestBrief'),
  getBrief: id => isDemo ? invoke('getBrief', id) : invoke('getBrief', { id })
}

},
"services/demo": function(module) {
const { stocks, sectors } = load("services/catalog")
const issues = load("services/archive")
const { getMarketOverview } = load("services/market")
const { isTradingDate, reportDateAt, publishedAt } = load("utils/time")
const STORAGE_KEY = 'fin3210.morningBrief.preferences.v2'
const PREVIOUS_STORAGE_KEY = 'fin3210.morningBrief.preferences.v1'

function readRevisions(activeDate = reportDateAt()) {
  const value = wx.getStorageSync(STORAGE_KEY)
  if (Array.isArray(value)) return value

  const previous = wx.getStorageSync(PREVIOUS_STORAGE_KEY)
  if (!Array.isArray(previous) || !previous.length) return []
  // Apply any edits that were queued for a later edition under the old rule.
  const revisions = previous.map(revision => {
    const release = Date.parse(publishedAt(revision.effectiveDate))
    const effectiveDate = Number.isFinite(release) && revision.effectiveDate < activeDate
      ? reportDateAt(release)
      : activeDate
    return { ...revision, effectiveDate }
  })
  wx.setStorageSync(STORAGE_KEY, revisions)
  return revisions
}

function getProfile() {
  const history = readRevisions()
  return history[history.length - 1] || null
}

function validIds(ids, catalog) {
  const valid = new Set(catalog.map(item => item.id))
  return Array.from(new Set(ids.filter(id => valid.has(id))))
}

function savePreferences({ stockIds, sectorIds }) {
  const activeDate = reportDateAt()
  const history = readRevisions(activeDate)
  const selection = {
    stockIds: validIds(stockIds, stocks),
    sectorIds: validIds(sectorIds, sectors),
    effectiveDate: activeDate
  }
  if (!selection.stockIds.length && !selection.sectorIds.length) {
    throw new Error('请至少关注一只股票或一个板块。')
  }
  const last = history[history.length - 1]
  if (last &&
      last.stockIds.join() === selection.stockIds.join() &&
      last.sectorIds.join() === selection.sectorIds.join()) {
    return last
  }
  wx.setStorageSync(STORAGE_KEY, history.filter(entry => entry.effectiveDate !== selection.effectiveDate).concat(selection))
  return selection
}

function getCatalog() {
  return { stocks, sectors }
}

function focusParts(item, kind) {
  return [{ text: item.label, kind, id: item.id }, { text: item.note }]
}

function demoFocus(edition, selection) {
  if (!edition) return undefined
  const parts = focusParts(edition.market, 'market')
  const sector = edition.sectors.find(item =>
    selection.sectorIds.includes(item.id) && !selection.stockIds.includes(item.stockId)
  )
  if (sector) parts.push({ text: '，' }, ...focusParts(sector, 'sector'))

  const stocks = edition.stocks.filter(item => selection.stockIds.includes(item.id))
  stocks.forEach((item, index) => {
    parts.push({ text: index === 0 ? '。自选可留意' : '、' }, ...focusParts(item, 'stock'))
  })
  parts.push({ text: '。' })
  return { parts }
}

function getBrief(date) {
  const activeDate = reportDateAt()
  if (!isTradingDate(date) || date > activeDate) return null
  const selection = readRevisions(activeDate).slice().reverse().find(entry => entry.effectiveDate <= date)
  const archive = issues.slice().reverse().find(issue => issue.date <= date)
  if (!selection || !archive) return null
  const watchedStocks = stocks.filter(stock => selection.stockIds.includes(stock.id))
  const watchedSectors = sectors.filter(sector => selection.sectorIds.includes(sector.id))
  return {
    id: date,
    date,
    publishedAt: publishedAt(date),
    sourceDate: archive.date,
    marketOverview: getMarketOverview(archive.date),
    focus: demoFocus(archive.focus, selection),
    stocks: watchedStocks.map(stock => ({
      ...stock,
      previousClose: null,
      outlook: null,
      reason: '本期未收录该股的新闻。',
      explanation: '',
      sources: [],
      ...archive.stocks[stock.id]
    })),
    sectors: watchedSectors.map(sector => ({
      ...sector,
      summary: '本期未收录该板块的新闻。',
      explanation: '',
      news: [],
      ...archive.sectors[sector.id],
      relatedStocks: watchedStocks.filter(stock => stock.sectorId === sector.id)
    }))
  }
}

function getLatestBrief() {
  return getBrief(reportDateAt())
}

module.exports = { getCatalog, getProfile, savePreferences, getLatestBrief, getBrief }

},
"services/catalog": function(module) {
const stocks = [
  { id: '300308.SZ', code: '300308', name: '中际旭创', sectorId: 'optics' },
  { id: '300502.SZ', code: '300502', name: '新易盛', sectorId: 'optics' },
  { id: '688981.SH', code: '688981', name: '中芯国际', sectorId: 'chips' },
  { id: '688256.SH', code: '688256', name: '寒武纪', sectorId: 'chips' },
  { id: '300750.SZ', code: '300750', name: '宁德时代', sectorId: 'energy' },
  { id: '002594.SZ', code: '002594', name: '比亚迪', sectorId: 'energy' },
  { id: '600519.SH', code: '600519', name: '贵州茅台', sectorId: 'consumer' },
  { id: '000333.SZ', code: '000333', name: '美的集团', sectorId: 'consumer' },
  { id: '600036.SH', code: '600036', name: '招商银行', sectorId: 'banks' },
  { id: '601398.SH', code: '601398', name: '工商银行', sectorId: 'banks' }
]

const sectors = [
  { id: 'optics', name: '光通信' },
  { id: 'chips', name: '半导体' },
  { id: 'energy', name: '新能源' },
  { id: 'consumer', name: '消费' },
  { id: 'banks', name: '银行' }
]

module.exports = { stocks, sectors }

},
"services/archive": function(module) {
const { stocks, sectors } = load("services/catalog")
const { getMarketNews } = load("services/market")
const { briefNewsWindow } = load("utils/time")

// Use the original disclosure date and keep example opinions separate from the source facts.
function filing(id, title, company, publishedAt, pdfId, summary, facts, category = '公司公告') {
  return {
    id, title, publishedAt, summary, category,
    publisher: company + ' · 巨潮资讯',
    url: 'https://static.cninfo.com.cn/finalpage/' + publishedAt + '/' + pdfId + '.PDF',
    facts: facts.map(([label, value]) => ({ label, value }))
  }
}

const innolight = filing(
  'innolight-first-buyback', '中际旭创披露首次回购', '中际旭创', '2026-12-01', '1225696388',
  '公司于 11 月 30 日首次回购 99,162 股，成交金额约 5,009 万元，不含交易费用。',
  [['回购数量', '99,162 股'], ['成交价格', '496.20–534.32 元/股'], ['占总股本', '0.0084%']]
)
const eoptolinkNovember = filing(
  'eoptolink-november-buyback', '新易盛披露回购执行情况', '新易盛', '2026-11-06', '1225660606',
  '截至 11 月 5 日，公司已回购 4,216,253 股，股份拟用于股权激励或员工持股计划。',
  [['累计回购', '4,216,253 股'], ['占总股本', '0.3023%']]
)
const eoptolink = filing(
  'eoptolink-december-buyback', '新易盛更新股份回购进展', '新易盛', '2026-12-02', '1225702597',
  '截至 11 月 30 日，公司累计回购 4,278,253 股，成交约 8.10 亿元，不含交易费用。',
  [['累计回购', '4,278,253 股'], ['占总股本', '0.3067%'], ['成交价格', '160.51–213.27 元/股']]
)
const smic = filing(
  'smic-q3', '中芯国际披露三季报', '中芯国际', '2026-11-13', '1225669092',
  '按国际财务报告准则，公司三季度销售收入 31.9 亿美元，环比增长 6.1%。',
  [['三季度销售收入', '31.9 亿美元'], ['环比变动', '+6.1%'], ['三季度毛利率', '29.9%']],
  '定期报告'
)
const cambricon = filing(
  'cambricon-q3', '寒武纪披露三季报', '寒武纪', '2026-10-24', '1225620944',
  '公司前三季度营业收入约 95.26 亿元，归母净利润约 37.15 亿元。',
  [['前三季度营收同比', '+106.76%'], ['前三季度归母净利同比', '+131.49%']],
  '定期报告'
)
const catlQuarter = filing(
  'catl-q3', '宁德时代披露三季报', '宁德时代', '2026-10-21', '1225613175',
  '公司三季度营业收入约 1,652.21 亿元，同比增长 58.58%。',
  [['单季营收同比', '+58.58%'], ['前三季度营收', '4,421.37 亿元']],
  '定期报告'
)
const catl = filing(
  'catl-december-buyback', '宁德时代更新 A 股回购进展', '宁德时代', '2026-12-02', '1225704396',
  '截至公告披露日，公司累计回购 2,615.93 万股 A 股，成交约 68.10 亿元，不含交易费用。',
  [['累计回购', '26,159,295 股'], ['占 A 股总股本', '0.5933%']]
)
const bydOctober = filing(
  'byd-october-sales', '比亚迪在调研记录中披露 10 月销量', '比亚迪', '2026-11-10', '1225665450',
  '公司在投资者交流中表示，10 月销量超 49 万辆，海外乘用车及皮卡销售近 17 万辆。',
  [['10 月销量', '超过 49 万辆'], ['1–10 月累计销量', '超过 362 万辆']],
  '投资者关系'
)
const byd = filing(
  'byd-november-sales', '比亚迪公布 11 月产销数据', '比亚迪', '2026-12-02', '1225701659',
  '11 月新能源汽车销量约 50 万辆，同比增长约 4.2%。前 11 个月累计销量同比下降 1.44%。',
  [['11 月销量', '500,170 辆'], ['11 月出口', '172,834 辆'], ['累计销量同比', '−1.44%']]
)
const moutai = filing(
  'moutai-interim-dividend', '贵州茅台公布中期分红方案', '贵州茅台', '2026-11-28', '1225692801',
  '公司拟每股派发现金红利 25.60 元（含税），按公告列示股本测算合计约 320.02 亿元。',
  [['拟每股派息', '25.60 元（含税）'], ['拟派息总额', '约 320.02 亿元']]
)
const mideaQuarter = filing(
  'midea-q3', '美的集团披露三季报', '美的集团', '2026-10-30', '1225645132',
  '公司三季度基本每股收益 2.02 元，同比增长 28.66%。前三季度经营现金流净额同比下降。',
  [['三季度基本每股收益', '2.02 元'], ['前三季度经营现金流净额同比', '−29.58%']],
  '定期报告'
)
const midea = filing(
  'midea-buyback-results', '美的集团公布股份回购结果', '美的集团', '2026-12-02', '1225700514',
  '截至 12 月 1 日，公司累计回购约 1.48 亿股，成交约 121.06 亿元，不含交易费用。回购股份拟用于注销。',
  [['累计回购', '148,497,601 股'], ['占注销前总股本', '1.95%']]
)
const cmb = filing(
  'cmb-q3', '招商银行披露三季报', '招商银行', '2026-10-31', '1225649239',
  '前三季度营业收入 2,648.52 亿元，归属于本行股东的净利润 1,164.76 亿元。',
  [['前三季度营收同比', '+5.34%'], ['前三季度归母净利同比', '+2.38%']],
  '定期报告'
)
const icbc = filing(
  'icbc-q3', '工商银行披露三季度业绩', '工商银行', '2026-10-31', '1225648840',
  '按公告所列国际财务报告准则口径，前三季度营业收入 6,671.37 亿元，归母净利润 2,856.40 亿元。',
  [['前三季度营收同比', '+9.19%'], ['前三季度归母净利同比', '+5.83%']],
  '定期报告'
)

const innolightDecember = {
  id: 'innolight-buyback-december-3',
  title: '中际旭创 12 月 3 日回购 10.28 万股',
  publisher: '中际旭创 · 翌日披露报表',
  publishedAt: '2026-12-03',
  url: 'https://pdf.dfcfw.com/pdf/H2_AN202612031832346236_1.pdf',
  category: '公司公告',
  summary: '公司于 12 月 3 日回购 102,800 股 A 股，支付约 4,997 万元。',
  facts: [
    { label: '回购数量', value: '102,800 股' },
    { label: '成交价格', value: '481–492 元/股' },
    { label: '合计金额', value: '49,974,245 元' }
  ]
}
const innolightDecember2 = {
  id: 'innolight-buyback-december-2',
  title: '中际旭创 12 月 2 日回购 10.11 万股',
  publisher: '中际旭创 · 翌日披露报表',
  publishedAt: '2026-12-02',
  url: 'https://pdf.dfcfw.com/pdf/H2_AN202612021832308732_1.pdf',
  category: '公司公告',
  summary: '公司于 12 月 2 日回购 101,100 股 A 股，支付约 4,999 万元。',
  facts: [
    { label: '回购数量', value: '101,100 股' },
    { label: '成交价格', value: '491.85–496.00 元/股' }
  ]
}
const bydBriefing = filing(
  'byd-december-briefing', '比亚迪调研纪要披露方程豹销量', '比亚迪', '2026-12-03', '1225706850',
  '公司在 12 月 3 日的调研记录中披露，方程豹 11 月销售超过 5 万辆。',
  [['11 月销量同比', '+34.4%'], ['11 月销量环比', '+14.6%']],
  '投资者关系'
)
// publicBy is a verified time by which the release was already publicly available.
// Entries are ordered newest first. A strongDirection can only be assigned to a
// verified disclosure with a substantial and clear implication for the stock.
const coverage = {
  '300308.SZ': [
    {
      source: innolightDecember, publicBy: '2026-12-03T18:30:09+08:00',
      reason: '昨日再回购 10.28 万股，关注后续执行。',
      explanation: '单日回购金额约 4,997 万元，占股本比例较小，对短期股价方向的影响仍不明朗。'
    },
    {
      source: innolightDecember2, publicBy: '2026-12-02T19:59:12+08:00',
      reason: '昨日回购 10.11 万股，规模和此前接近。',
      explanation: '回购执行仍在继续，单日金额与此前接近。'
    },
    {
      source: innolight, publicBy: '2026-12-01T17:28:44+08:00',
      reason: '披露首次回购，规模占总股本 0.0084%。',
      explanation: '首次回购约 5,009 万元，可以继续跟踪回购节奏。'
    }
  ],
  '300502.SZ': [
    {
      source: eoptolink, publicBy: '2026-12-02T16:34:00+08:00',
      reason: '回购总额略过方案下限，关注后续执行。',
      explanation: '累计回购约 8.10 亿元，刚超过原方案的 8 亿元下限。'
    },
    { source: eoptolinkNovember }
  ],
  '688981.SH': [{ source: smic }],
  '688256.SH': [{ source: cambricon }],
  '300750.SZ': [
    {
      source: catl, publicBy: '2026-12-02T20:41:58+08:00',
      reason: '回购继续执行，累计占 A 股股本 0.59%。',
      explanation: '这是已知回购方案的进展，后续可结合出货和利润率观察。'
    },
    { source: catlQuarter }
  ],
  '002594.SZ': [
    {
      source: bydBriefing, publicBy: '2026-12-03T19:06:00+08:00',
      reason: '昨日调研披露方程豹销量，集团影响待观察。',
      explanation: '方程豹 11 月销量超过 5 万辆，属于单一品牌的数据。'
    },
    {
      source: {
        ...byd, publishedAt: '2026-12-01', publisher: '比亚迪 · 港交所',
        url: 'https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1201/2026120103291.pdf'
      },
      publicBy: '2026-12-01T20:04:00+08:00',
      reason: '单月销量上涨，累计销量仍低于上年同期。',
      explanation: '11 月销量同比增长约 4.2%，前 11 个月累计销量同比下降 1.44%。'
    },
    { source: bydOctober }
  ],
  '600519.SH': [{ source: moutai }],
  '000333.SZ': [
    {
      source: { ...midea, publishedAt: '2026-12-01' }, publicBy: '2026-12-01T17:59:40+08:00',
      reason: '披露回购结果，后续影响仍待观察。',
      explanation: '公司公告回购已完成，累计成交约 121.06 亿元。股份拟用于注销。'
    },
    { source: mideaQuarter }
  ],
  '600036.SH': [{ source: cmb }],
  '601398.SH': [{ source: icbc }]
}

const focusByDate = {
  '2026-12-04': {
    market: {
      id: 'pbc-buyout-reverse-repo-20261203', label: '央行买断式逆回购', note: '较同期限到期量多3000亿元'
    },
    sectors: [
      { id: 'banks', label: '银行板块', note: '留意年末流动性' },
      { id: 'energy', label: '新能源板块', note: '可看方程豹销量', stockId: '002594.SZ' },
      { id: 'optics', label: '光通信板块', note: '可看中际旭创回购', stockId: '300308.SZ' }
    ],
    stocks: [
      { id: '002594.SZ', label: '比亚迪', note: '方程豹11月销量超5万辆' },
      { id: '300308.SZ', label: '中际旭创', note: '回购10.28万股' }
    ]
  }
}

// Unadjusted A-share closes by actual trading date, from the linked daily OHLC tables.
const closes = {
  '2026-12-01': {
    '300308.SZ': 494.81, '300502.SZ': 220.92, '688981.SH': 131.00, '688256.SH': 1067.20,
    '300750.SZ': 220.00, '002594.SZ': 76.82, '600519.SH': 1481.06, '000333.SZ': 92.50,
    '600036.SH': 42.34, '601398.SH': 9.07
  },
  '2026-12-02': {
    '300308.SZ': 494.61, '300502.SZ': 221.98, '688981.SH': 132.09, '688256.SH': 1090.00,
    '300750.SZ': 212.80, '002594.SZ': 73.85, '600519.SH': 1481.78, '000333.SZ': 91.78,
    '600036.SH': 41.99, '601398.SH': 9.10
  },
  '2026-12-03': {
    '300308.SZ': 484.13, '300502.SZ': 214.14, '688981.SH': 130.00, '688256.SH': 1035.90,
    '300750.SZ': 211.65, '002594.SZ': 73.57, '600519.SH': 1485.00, '000333.SZ': 90.33,
    '600036.SH': 42.05, '601398.SH': 9.08
  }
}

const quotePublisher = '大波浪数据 · 历史行情'

// The earliest sample uses the day change reported alongside each December 1 close.
const firstDayChanges = {
  '300308.SZ': -7.02, '300502.SZ': -8.10, '688981.SH': -3.45, '688256.SH': -6.79,
  '300750.SZ': 0.55, '002594.SZ': 1.11, '600519.SH': 1.06, '000333.SZ': -0.09,
  '600036.SH': 0.83, '601398.SH': 0.78
}

function formatMove(changePct) {
  if (!Number.isFinite(changePct)) return ''
  return changePct === 0 ? '持平' : (changePct > 0 ? '涨' : '跌') + Math.abs(changePct).toFixed(2) + '%'
}

function makeIssue(date) {
  const { start, end } = briefNewsWindow(date)
  const cutoff = Date.parse(end)
  const windowStart = Date.parse(start)
  const closeDate = start.slice(0, 10)
  const stockEntries = {}
  const sectorEntries = {}
  const currentCloses = closes[closeDate]
  const precedingCloses = Object.values(closes)[Object.keys(closes).indexOf(closeDate) - 1] || {}
  const marketNews = getMarketNews(date)
  for (const { id } of stocks) {
    const available = coverage[id].filter(({ source, publicBy }) =>
      publicBy ? Date.parse(publicBy) < cutoff : source.publishedAt < date
    )
    const news = available.filter(({ publicBy }) => publicBy && Date.parse(publicBy) >= windowStart)
    const lead = news[0]
    const earlier = available.find(item => !news.includes(item))
    const previous = precedingCloses[id]
    const previousChangePct = previous
      ? Number(((currentCloses[id] - previous) / previous * 100).toFixed(2))
      : firstDayChanges[id]
    const move = formatMove(previousChangePct)
    stockEntries[id] = {
      previousClose: currentCloses[id], previousChangePct, closeDate, move,
      outlook: lead ? lead.strongDirection || 'watch' : null,
      reason: lead ? lead.reason : '本期未收录新消息',
      explanation: lead ? lead.explanation : '',
      updateKind: lead ? 'news' : 'market',
      priceSource: { publisher: quotePublisher, url: 'https://www.yyqyx.com/s/' + id },
      sources: news.map(({ source }) => source),
      backgroundSources: earlier ? [earlier.source] : []
    }
  }
  for (const { id } of sectors) {
    const members = stocks.filter(stock => stock.sectorId === id)
    const entries = members.map(stock => stockEntries[stock.id])
    const newsItem = source => ({ id: source.id, title: source.title, summary: source.summary, source })
    const sectorNews = marketNews.filter(source => source.sectorIds && source.sectorIds.includes(id))
    const news = sectorNews.map(newsItem).concat(entries.flatMap(entry => entry.sources.map(newsItem)))
    const backgroundNews = entries.flatMap(entry => entry.backgroundSources.map(newsItem))
    const headline = news[0]
    const marketSummary = members.filter(stock => stockEntries[stock.id].move)
      .map(stock => stock.name + stockEntries[stock.id].move).join('，')
    sectorEntries[id] = {
      summary: headline ? headline.title : marketSummary || '本期未收录新消息',
      news,
      backgroundNews,
      marketSnapshot: {
        date: closeDate,
        publisher: quotePublisher,
        stocks: members.map(stock => ({
          ...stock,
          previousClose: stockEntries[stock.id].previousClose,
          previousChangePct: stockEntries[stock.id].previousChangePct
        }))
      }
    }
  }
  return { date, focus: focusByDate[date], stocks: stockEntries, sectors: sectorEntries }
}

module.exports = ['2026-12-02', '2026-12-03', '2026-12-04'].map(makeIssue)

},
"services/market": function(module) {
const { briefNewsWindow } = load("utils/time")

const closes = {
  '2026-12-01': {
    priceSource: { publisher: '智通财经', url: 'https://stock.10jqka.com.cn/20261201/c682404696.shtml' },
    shanghai: { close: 3653.22, changePct: -0.58 },
    shenzhen: { close: 11001.46, changePct: -1.37 },
    chinext: { close: 2469.09, changePct: -2.88 },
    star50: { close: 1371.68, changePct: -3.54 }
  },
  '2026-12-02': {
    priceSource: { publisher: '新华财经', url: 'https://m.cnfin.com/yw-lb/zixun/20261202/4503361_1.html' },
    shanghai: { close: 3667.76, changePct: 0.40 },
    shenzhen: { close: 11062.43, changePct: 0.55 },
    chinext: { close: 2484.30, changePct: 0.62 },
    star50: { close: 1397.74, changePct: 1.90 }
  },
  '2026-12-03': {
    priceSource: { publisher: '同花顺金融研究中心', url: 'https://news.10jqka.com.cn/20261203/c682500984.shtml' },
    shanghai: { close: 3664.02, changePct: -0.10 },
    shenzhen: { close: 11035.20, changePct: -0.25 },
    chinext: { close: 2464.51, changePct: -0.80 },
    star50: { close: 1383.20, changePct: -1.04 }
  }
}

const marketNews = [
  {
    id: 'pbc-buyout-reverse-repo-20261203',
    title: '央行预告开展 8000 亿元买断式逆回购',
    publisher: '新华社',
    publishedAt: '2026-12-03T17:56:38+08:00',
    category: '盘前要闻',
    url: 'https://www1.xinhuanet.com/20261203/736941e82782451e8d410d388098e5cd/c.html',
    sectorIds: ['banks'],
    impact: { target: '银行间流动性', direction: 'positive' },
    summary: '央行 12 月 3 日宣布，次日将开展 8000 亿元、91 天期买断式逆回购。当月同期限操作有 5000 亿元到期，续作规模多出 3000 亿元。这有助于银行体系保持年末流动性。',
    facts: [
      { label: '操作规模', value: '8000 亿元' },
      { label: '期限', value: '91 天' },
      { label: '同期限加量', value: '3000 亿元' }
    ]
  },
  {
    id: 'hkex-trading-hours-20261203',
    title: '港交所就增设证券早市及晚市征询意见',
    publisher: '香港交易所',
    publishedAt: '2026-12-03',
    publicBy: '2026-12-03T17:06:00+08:00',
    category: '盘前要闻',
    url: 'https://www.hkex.com.hk/-/media/HKEX-Market/News/Market-Consultations/2016-Present/December-2026-Extended-Trading-Hours-for-the-Hong-Kong-Securities-Market/Discussion-Paper/dp202612_c.pdf',
    summary: '港交所于 12 月 3 日公布讨论文件，征询是否增设早间或晚间证券交易时段。方案若落实，将增加港股与其他市场交易时段的重叠，目前仍在征询意见。',
    facts: [
      { label: '拟议早市', value: '06:00–09:00' },
      { label: '拟议晚市', value: '18:00–次日 01:00' }
    ]
  }
]

function getMarketNews(date) {
  const { start, end } = briefNewsWindow(date)
  const from = Date.parse(start)
  const until = Date.parse(end)
  return marketNews.filter(item => {
    const time = Date.parse(item.publicBy || item.publishedAt)
    return time >= from && time < until
  })
}

function getMarketOverview(date) {
  const closeDate = briefNewsWindow(date).start.slice(0, 10)
  const closing = closes[closeDate]
  if (!closing) return null
  return {
    closeDate,
    priceSource: closing.priceSource,
    indices: [
      { id: '000001.SH', name: '上证指数', ...closing.shanghai },
      { id: '399001.SZ', name: '深证成指', ...closing.shenzhen },
      { id: '399006.SZ', name: '创业板指', ...closing.chinext },
      { id: '000688.SH', name: '科创50', ...closing.star50 }
    ],
    news: getMarketNews(date)
  }
}

module.exports = { getMarketNews, getMarketOverview }

},
"utils/time": function(module) {
const HOUR = 3600000
const DAY = 24 * HOUR
const ZONE = 8 * HOUR
const RELEASE = 9 * HOUR

// SSE and SZSE A-share closures for 2026. Weekend make-up workdays are still closed.
const closures = [
  ['2026-01-01', '2026-01-03'],
  ['2026-02-15', '2026-02-23'],
  ['2026-04-04', '2026-04-06'],
  ['2026-05-01', '2026-05-05'],
  ['2026-06-19', '2026-06-21'],
  ['2026-09-25', '2026-09-27'],
  ['2026-10-01', '2026-10-07']
]

function dateKey(timestamp) {
  return new Date(timestamp).toISOString().slice(0, 10)
}

function isDateKey(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  const time = Date.parse(date + 'T00:00:00Z')
  return Number.isFinite(time) && dateKey(time) === date
}

function isTradingDate(date) {
  if (!isDateKey(date)) return false
  const day = new Date(date + 'T00:00:00Z')
  const weekday = day.getUTCDay()
  return weekday >= 1 && weekday <= 5 &&
    !closures.some(([start, end]) => start <= date && date <= end)
}

function reportDateAt(now = Date.now()) {
  let day = now + ZONE - RELEASE
  while (!isTradingDate(dateKey(day))) day -= DAY
  return dateKey(day)
}

function publishedAt(date) {
  return date + 'T09:00:00+08:00'
}

function briefNewsWindow(date) {
  const end = publishedAt(date)
  const previousTradingDate = reportDateAt(Date.parse(end) - 1)
  return { start: previousTradingDate + 'T09:30:00+08:00', end }
}

function nextReleaseAt(now = Date.now()) {
  let day = now + ZONE - RELEASE + DAY
  while (!isTradingDate(dateKey(day))) day += DAY
  return Date.parse(publishedAt(dateKey(day)))
}

function formatBeijing(instant) {
  const time = Date.parse(instant)
  return Number.isFinite(time)
    ? new Date(time + ZONE).toISOString().slice(0, 16).replace('T', ' ')
    : ''
}

function formatReportDate(key) {
  if (!isDateKey(key)) return ''
  const date = new Date(key + 'T00:00:00Z')
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return (date.getUTCMonth() + 1) + '月' + date.getUTCDate() + '日 · ' + weekdays[date.getUTCDay()]
}

module.exports = { isDateKey, isTradingDate, reportDateAt, publishedAt, briefNewsWindow, nextReleaseAt, formatBeijing, formatReportDate }

},
"utils/presentation": function(module) {
const { formatBeijing, formatReportDate, isDateKey } = load("utils/time")

const watch = { label: '观察', color: 'neutral' }
const noNews = { label: '--', color: 'neutral' }
const outlooks = {
  up: { label: '利好', color: 'up' },
  down: { label: '利空', color: 'down' },
  watch,
  neutral: watch
}

// Wrap the quantity as one typographic unit. Preserve the exact text for copying and reading aloud.
function readingRuns(value) {
  const runs = value.split(/([+−-]?\d[\d,]*(?:\.\d+)?\s*(?:(?:万亿|亿|万)?(?:元|股)|%|％|个基点))/g)
  return runs.map((text, key) => ({ text, key, keep: key % 2 === 1 && text.length <= 14 })).filter(run => run.text)
}

function sectorArt(id) {
  return ['optics', 'chips', 'energy', 'consumer', 'banks'].includes(id) ? id : ''
}

function formatNumber(value) {
  return value.toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ',')
}

function changeView(changePct) {
  if (!Number.isFinite(changePct)) return { changeText: '—', changeColor: 'neutral' }
  const sign = changePct > 0 ? '+' : changePct < 0 ? '−' : ''
  return {
    changeText: sign + Math.abs(changePct).toFixed(2) + '%',
    changeColor: changePct > 0 ? 'up' : changePct < 0 ? 'down' : 'neutral'
  }
}

function stockView(item) {
  const marketOnly = item.updateKind === 'market' || item.updateKind === 'event'
  const assessment = item.explanation || (item.reason && /(?:偏利好|偏利空|中性)[。！! ]*$/.test(item.reason))
  const outlook = !marketOnly && assessment && Object.prototype.hasOwnProperty.call(outlooks, item.outlook)
    ? outlooks[item.outlook] : noNews
  return {
    ...item,
    ...changeView(item.previousChangePct),
    closeText: Number.isFinite(item.previousClose) ? '¥' + formatNumber(item.previousClose) : '—',
    outlookLabel: outlook.label,
    outlookColor: outlook.color
  }
}

function quoteDate(item, editionDate) {
  const dates = [item.closeDate, item.marketDate].filter(date => isDateKey(date))
  const date = dates[0]
  return date && (!editionDate || date < editionDate) && dates.every(value => value === date) ? date : ''
}

function quoteDateText(date, editionDate) {
  if (!date) return ''
  return editionDate && date.slice(0, 4) === editionDate.slice(0, 4) ? formatReportDate(date).split(' · ')[0] : date
}

function sourceView(source) {
  if (!source) return null
  const date = source.publishedAt
  const timeText = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? date
    : formatBeijing(date)
  return { ...source, byline: [source.publisher, timeText].filter(Boolean).join(' · ') }
}

function detailUrl(kind, reportId, itemId) {
  return '/pages/detail/index?kind=' + kind +
    '&reportId=' + encodeURIComponent(reportId) + '&id=' + encodeURIComponent(itemId)
}

function sourceUrl(kind, reportId, sourceId, id) {
  const query = { kind, reportId, sourceId }
  if (id) query.id = id
  return '/pages/source/index?' + Object.keys(query).map(key =>
    key + '=' + encodeURIComponent(query[key])).join('&')
}

function sourceLink(url) {
  return typeof url === 'string' && /^https?:\/\/[^\s/?#]+[^\s]*$/i.test(url) ? url : ''
}

function copySourceLink(url) {
  if (sourceLink(url)) {
    wx.setClipboardData({ data: url, success: () => wx.showToast({ title: '已复制原文链接', icon: 'none' }) })
  }
}

module.exports = { readingRuns, sectorArt, formatNumber, changeView, stockView, quoteDate, quoteDateText, sourceView, detailUrl, sourceUrl, sourceLink, copySourceLink }

},
"utils/report": function(module) {
const { formatBeijing, formatReportDate, isDateKey } = load("utils/time")
const { readingRuns, changeView, formatNumber, quoteDate, quoteDateText, sourceLink, sourceView, stockView } = load("utils/presentation")
const { focusView } = load("utils/brief-focus")

let visibleReport = null

function rows(value) {
  return Array.isArray(value) ? value : []
}

function string(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function copy(value) {
  const text = string(value)
  return /^(?:[-—]+|本期暂?(?:无|未收录)(?:相关|该股的|该板块的)?(?:新?消息|新闻)[。.]?)$/.test(text) ? '' : text
}

function itemIdentity(item, fallbackName) {
  const id = item && string(item.id)
  const name = item && (string(item.name) || fallbackName || id)
  return name ? { id, name, key: id || name } : null
}

function sourceRecord(value, fallback = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const url = sourceLink(string(value.url))
  const id = string(value.id) || string(fallback.id) || url
  const publisher = string(value.publisher)
  const title = string(value.title) || string(fallback.title) || (url && (publisher || '查看原文'))
  if (!title) return null
  return sourceView({
    ...value, id, key: id || title, url, title, publisher,
    publishedAt: string(value.publishedAt),
    summary: copy(value.summary) || copy(fallback.summary),
    facts: rows(value.facts).filter(fact => fact && string(fact.label) && (string(fact.value) || Number.isFinite(fact.value)))
  })
}

function sources(value) {
  return rows(value).map(source => sourceRecord(source)).filter(Boolean)
}

function newsRows(value) {
  return rows(value).filter(Boolean).map(row => {
    const source = sourceRecord(row.source, row) || ((row.url || row.publisher || row.publishedAt) && sourceRecord(row)) || null
    const title = copy(row.title) || (source && source.title)
    const summary = copy(row.summary)
    return title && { id: string(row.id) || (source && source.id) || title, title, summary, source }
  }).filter(Boolean)
}

function hasStockQuote(stock) {
  return Number.isFinite(stock.previousClose) || Number.isFinite(stock.previousChangePct)
}

function stockRecord(stock, editionDate, isDemo, snapshotDate) {
  const identity = itemIdentity(stock, stock && string(stock.code))
  if (!identity) return null
  const code = string(stock.code)
  const closeDate = hasStockQuote(stock) ? quoteDate(stock, editionDate) || snapshotDate || '' : ''
  const reason = copy(stock.reason)
  const currentSources = sources(stock.sources).concat(sources(stock.eventSources))
  const backgroundSources = sources(stock.backgroundSources)
  const displayReason = reason || (currentSources[0] && currentSources[0].title) || copy(stock.explanation)
  return stockView({
    ...stock, ...identity, code, closeDate, closeDateText: quoteDateText(closeDate, editionDate),
    priceSource: string(stock.priceSource && stock.priceSource.publisher),
    closeLabel: isDemo && closeDate ? '昨收' : '收盘',
    reason, displayReason, reasonRuns: readingRuns(displayReason),
    explanation: copy(stock.explanation),
    sources: currentSources,
    backgroundSources,
    inlineSources: currentSources.concat(backgroundSources)
  })
}

function sectorRecord(sector, editionDate, isDemo) {
  const identity = itemIdentity(sector)
  if (!identity) return null
  const snapshot = sector.marketSnapshot
  const snapshotDate = isDemo && snapshot ? quoteDate({ closeDate: snapshot.date }, editionDate) : ''
  const representatives = rows(snapshot && snapshot.stocks).filter(item => item && hasStockQuote(item))
    .map(item => stockRecord(item, editionDate, isDemo, snapshotDate)).filter(Boolean)
  const news = newsRows(sector.news).concat(newsRows(sector.events))
  const backgroundNews = newsRows(sector.backgroundNews)
  const summary = copy(sector.summary)
  const displaySummary = summary || (news[0] && news[0].title) || copy(sector.explanation)
  return {
    ...identity,
    summary, displaySummary, summaryRuns: readingRuns(displaySummary),
    explanation: copy(sector.explanation),
    news,
    backgroundNews,
    inlineNews: news.concat(backgroundNews),
    relatedStocks: rows(sector.relatedStocks).filter(item => itemIdentity(item, item && string(item.code))),
    marketSnapshot: representatives.length ? { stocks: representatives, publisher: string(snapshot.publisher) } : null
  }
}

function marketRecord(overview, editionDate, isDemo) {
  if (!overview) return null
  const demoDate = isDemo ? quoteDate({ closeDate: overview.closeDate }, editionDate) : ''
  const indices = rows(overview.indices).filter(index => index && (Number.isFinite(index.close) || Number.isFinite(index.changePct)))
    .map(index => {
      const identity = itemIdentity(index, string(index.id))
      if (!identity) return null
      const closeDate = quoteDate(index, editionDate) || demoDate
      return {
        ...index, ...identity, closeDate, closeDateText: quoteDateText(closeDate, editionDate),
        closeText: Number.isFinite(index.close) ? formatNumber(index.close) : '',
        ...changeView(index.changePct)
      }
    }).filter(Boolean)
  const sharedDate = indices.length && indices.every(index => index.closeDate === indices[0].closeDate) ? indices[0].closeDate : ''
  const dateLabel = quoteDateText(sharedDate, editionDate)
  const news = sources(overview.news).map(item => {
    const impact = item.impact || {}
    const target = string(impact.target)
    const positive = impact.direction === 'positive'
    const negative = impact.direction === 'negative'
    return {
      ...item,
      impactText: target && (positive || negative) ? target + (positive ? '利好' : '利空') : '',
      impactColor: positive ? 'up' : 'down'
    }
  })
  if (!indices.length && !news.length) return null
  return {
    indices, news, sharedDate,
    closeLabel: [dateLabel, isDemo && sharedDate ? '昨收' : '收盘行情'].filter(Boolean).join(' · ')
  }
}

function reportRecord(payload, isDemo) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null
  // The published API accepts calendar dates as route IDs.
  const issuedId = isDateKey(payload.id) ? payload.id : ''
  const date = isDateKey(payload.date) ? payload.date : issuedId
  const id = issuedId && issuedId !== date ? '' : date
  const editionDate = isDemo && isDateKey(payload.sourceDate) ? payload.sourceDate : date
  const stocks = rows(payload.stocks).map(stock => stockRecord(stock, editionDate, isDemo)).filter(stock => stock &&
    (hasStockQuote(stock) || stock.reason || stock.explanation || stock.sources.length || stock.backgroundSources.length))
  const sectors = rows(payload.sectors).map(sector => sectorRecord(sector, editionDate, isDemo)).filter(sector => sector &&
    (sector.summary || sector.explanation || sector.news.length || sector.backgroundNews.length || sector.marketSnapshot ||
      sector.relatedStocks.some(stock => stocks.some(row => row.id === stock.id))))
  const market = marketRecord(payload.marketOverview, editionDate, isDemo)
  const lead = focusView({ id, stocks, sectors, focus: payload.focus }, market)
  const hasContent = Boolean(stocks.length || sectors.length || market || lead)
  if (!date && !hasContent) return null
  return {
    id, date, stocks, sectors, market, hasContent, lead,
    dateText: formatReportDate(editionDate),
    updateText: formatBeijing(string(payload.publishedAt)).slice(-5),
    stockCloseLabel: isDemo && stocks.length && stocks.every(stock => !hasStockQuote(stock) || stock.closeDate) ? '昨收' : '收盘'
  }
}

function editionItem(report, kind, id) {
  if (!report) return null
  const list = kind === 'stock' ? report.stocks : report.sectors
  return list.find(item => item.id === id) || null
}

function editionSource(report, kind, id, sourceId) {
  if (!report) return null
  if (kind === 'market') return report.market && report.market.news.find(source => source.id === sourceId)
  const item = editionItem(report, kind, id)
  if (!item) return null
  if (kind === 'stock') return item.sources.concat(item.backgroundSources).find(source => source.id === sourceId)
  const row = item.news.concat(item.backgroundNews).find(news => news.source && news.source.id === sourceId)
  return row && row.source
}

function rememberReport(report) {
  visibleReport = report && report.id && report.hasContent ? report : null
}

function recentReport(id) {
  return visibleReport && visibleReport.id === id ? visibleReport : null
}

module.exports = { reportRecord, editionItem, editionSource, rememberReport, recentReport }

},
"utils/brief-focus": function(module) {
const FOCUS_CHAR_LIMIT = 80

function boundedText(text) {
  return Boolean(text.trim()) && Array.from(text).length <= FOCUS_CHAR_LIMIT
}

function personalizedParts(report, market) {
  const parts = report.focus && report.focus.parts
  if (!Array.isArray(parts) || !parts.length) return null

  const targets = new Map([
    ['stock', new Set(report.stocks.map(item => item.id))],
    ['sector', new Set(report.sectors.map(item => item.id))],
    ['market', new Set((market ? market.news : []).map(item => item.id))]
  ])
  const clean = []
  for (const part of parts) {
    if (!part || typeof part.text !== 'string' || !part.text.trim()) return null
    const text = part.text.replace(/\s+/g, ' ')
    const { kind, id } = part
    if (kind || id) {
      const ids = targets.get(kind)
      if (!id || !ids || !ids.has(id) || !/[0-9A-Za-z\u3400-\u9fff]/.test(text)) return null
    }
    clean.push(kind && report.id ? { text, kind, id } : { text })
  }
  const paragraph = clean.map(part => part.text).join('').trim()
  if (!boundedText(paragraph) || !/[0-9A-Za-z\u3400-\u9fff]/.test(paragraph) || /：\s*(?:[。；、，：]|$)/.test(paragraph)) return null
  if (!report.stocks.length && !report.sectors.length && !market && !/[。！？.!?]$/.test(paragraph)) return null
  return clean
}

function excerpt(text, length) {
  const letters = Array.from(text.trim().replace(/\s+/g, ' ').replace(/[。；、，：]+$/, ''))
  return letters.length > length ? letters.slice(0, length - 1).join('') + '…' : letters.join('')
}

function stockQuote(stock) {
  if (stock.closeText !== '—') return `收盘价 ${stock.closeText}`
  return stock.changeText !== '—' ? `涨跌幅 ${stock.changeText}` : ''
}

function sectorNote(sector) {
  const story = sector.news[0]
  const representative = sector.marketSnapshot && sector.marketSnapshot.stocks[0]
  return sector.summary || (story && story.title) || sector.explanation ||
    (representative && `${representative.name}${stockQuote(representative)}`)
}

function watchlistParts(report) {
  const stocks = report.stocks.map(stock => ({
    item: stock, kind: 'stock',
    note: stock.reason || (stock.sources[0] && stock.sources[0].title) || stock.explanation || stockQuote(stock)
  })).filter(entry => entry.note)
  const sectors = report.sectors.map(sector => ({
    item: sector, kind: 'sector',
    note: sectorNote(sector)
  })).filter(entry => entry.note)
  const selected = [stocks[0], sectors[0], stocks[1]].filter(Boolean)
  const parts = []
  for (const { item, kind, note } of selected) {
    const name = excerpt(item.name, 10)
    const summary = excerpt(note, 22)
    if (!name || !summary) continue
    const label = report.id && item.id ? { text: name, kind, id: item.id } : { text: name }
    const block = [label, { text: `：${summary}。` }]
    if (boundedText(parts.concat(block).map(part => part.text).join(''))) parts.push(...block)
  }
  return parts.length ? parts : null
}

function marketParts(market, id) {
  if (!market) return null
  const first = market.news[0]
  if (first) {
    const text = excerpt(first.title, FOCUS_CHAR_LIMIT)
    return [id && first.id ? { text, kind: 'market', id: first.id } : { text }]
  }
  if (!market.indices.length) return null

  const movesKnown = market.indices.filter(item => Number.isFinite(item.changePct))
  if (!movesKnown.length) {
    const index = market.indices[0]
    return [{ text: `${excerpt(index.name, 16)}收盘点位 ${index.closeText}。` }]
  }
  const up = movesKnown.filter(item => item.changePct > 0).length
  const down = movesKnown.filter(item => item.changePct < 0).length
  const flat = movesKnown.length - up - down
  const moves = [up && `${up} 个指数上涨`, down && `${down} 个指数下跌`, flat && `${flat} 个指数持平`]
  const date = market.sharedDate && market.indices[0].closeDateText
  return [{ text: `${date || '可用行情中'}，${moves.filter(Boolean).join('、')}。` }]
}

function focusView(report, market) {
  if (!report) return null
  const parts = personalizedParts(report, market) || watchlistParts(report) || marketParts(market, report.id)
  return parts && parts.map((part, key) => ({ ...part, key }))
}

module.exports = { FOCUS_CHAR_LIMIT, focusView }

},
"pages/picker/index": function(module) {
const api = load("services/api")
const { sectorArt } = load("utils/presentation")
const PAGE_SIZE = 50

function usableOptions(rows) {
  const ids = new Set()
  return (Array.isArray(rows) ? rows : []).filter(item => {
    if (!item || typeof item.id !== 'string' || !item.id.trim() ||
        typeof item.name !== 'string' || !item.name.trim() || ids.has(item.id)) return false
    ids.add(item.id)
    return true
  })
}

// The directory may reorder, omit or add sectors. Never infer membership from row position.
function sectorChoices(sectors, stocks) {
  const examples = new Map()
  for (const stock of stocks) {
    if (!stock.sectorId) continue
    if (!examples.has(stock.sectorId)) examples.set(stock.sectorId, [])
    const names = examples.get(stock.sectorId)
    if (names.length < 2 && !names.includes(stock.name)) names.push(stock.name)
  }
  return sectors.map(sector => ({
    ...sector,
    art: sectorArt(sector.id),
    examples: (examples.get(sector.id) || []).join(' · ')
  }))
}

function followedFirst(items, selected) {
  const followed = items.filter(item => selected.has(item.id))
  return followed.concat(items.filter(item => !selected.has(item.id)))
}

Page({
  data: {
    editing: false,
    activeTab: 'sectors',
    query: '',
    searchFocused: false,
    items: [],
    hasMore: false,
    stockCount: 0,
    sectorCount: 0,
    total: 0,
    selectedItems: [],
    loading: true,
    saving: false,
    error: ''
  },

  onLoad(query) {
    const editing = query.mode === 'edit'
    this.setData({
      editing,
      activeTab: editing && query.tab !== 'sectors' ? 'stocks' : 'sectors'
    })
    if (editing) wx.setNavigationBarTitle({ title: '管理关注' })
    this.loadOptions()
  },

  async loadOptions() {
    this.setData({ loading: true, error: '' })
    try {
      const [catalog, profile] = await Promise.all([api.getCatalog(), api.getProfile()])
      if (profile !== null && (!profile || ![profile.stockIds, profile.sectorIds].every(
        ids => Array.isArray(ids) && ids.every(id => typeof id === 'string' && id.trim())
      ))) throw new Error('原有关注暂未读全，请重新加载。')
      // Keep unsaved choices when retrying an incomplete catalog.
      if (!this.selected) this.selected = {
        stocks: new Set(profile ? profile.stockIds : []),
        sectors: new Set(profile ? profile.sectorIds : [])
      }
      const stocks = usableOptions(catalog && catalog.stocks)
      const sectors = sectorChoices(usableOptions(catalog && catalog.sectors), stocks)
      this.catalog = {
        stocks: followedFirst(stocks, this.selected.stocks),
        sectors: followedFirst(sectors, this.selected.sectors)
      }
      this.setData({ canSearchStocks: Boolean(stocks.length), hasArtwork: sectors.some(item => item.art) })
      const tab = this.data.activeTab
      const other = tab === 'stocks' ? 'sectors' : 'stocks'
      if (!this.catalog[tab].length && this.catalog[other].length) {
        this.setData({ activeTab: other, query: '' })
      }
      this.refreshOptions()
      this.setData({ loading: false })
    } catch (error) {
      this.setData({ loading: false, error: error.message || '加载选项失败，请重试。' })
    }
  },

  refreshOptions() {
    const { activeTab } = this.data
    const query = this.data.query.trim().normalize('NFKC').toLowerCase()
    const catalog = this.catalog[activeTab]
    this.setData({ catalogEmpty: !catalog.length })
    this.results = query ? catalog.filter(item =>
      item.name.toLowerCase().includes(query) ||
      (item.code != null && String(item.code).toLowerCase().includes(query)) ||
      String(item.id).toLowerCase() === query
    ) : catalog
    this.showOptions(PAGE_SIZE)
  },

  showOptions(limit) {
    const selected = this.selected[this.data.activeTab]
    const items = this.results.slice(0, limit).map(item => ({ ...item, selected: selected.has(item.id) }))
    const stockCount = this.selected.stocks.size
    const sectorCount = this.selected.sectors.size
    this.setData({ items, hasMore: this.results.length > items.length, stockCount, sectorCount, total: stockCount + sectorCount })
  },

  onReachBottom() {
    if (this.data.hasMore && !this.data.selectedItems.length) this.showOptions(this.data.items.length + PAGE_SIZE)
  },

  switchTab(event) {
    const { tab } = event.currentTarget.dataset
    if (this.data.saving || tab === this.data.activeTab) return
    this.setData({ activeTab: tab, query: '', searchFocused: false })
    if (this.catalog) this.refreshOptions()
  },

  openStockSearch() {
    if (this.data.saving) return
    this.setData({ activeTab: 'stocks', query: '', searchFocused: true })
    if (this.catalog) this.refreshOptions()
  },

  onSearch(event) {
    this.setData({ query: event.detail.value })
    if (this.catalog) this.refreshOptions()
  },

  clearSearch() {
    this.setData({ query: '' })
    if (this.catalog) this.refreshOptions()
  },

  blurSearch() {
    this.setData({ searchFocused: false })
  },

  toggle(event) {
    if (this.data.saving || !this.catalog) return
    const { id } = event.currentTarget.dataset
    const { tab } = event.currentTarget.dataset
    if (tab !== this.data.activeTab || !this.catalog[tab].some(item => item.id === id)) return
    const selected = this.selected[tab]
    if (selected.has(id)) selected.delete(id)
    else selected.add(id)
    this.showOptions(this.data.items.length)
  },

  openSelected() {
    if (!this.data.total || this.data.loading || this.data.saving || this.data.error) return
    const selectedItems = ['stocks', 'sectors'].flatMap(tab => {
      const items = new Map(this.catalog[tab].map(item => [item.id, item]))
      return Array.from(this.selected[tab], id => ({
        ...(items.get(id) || { id, name: id }),
        tab,
        key: tab + ':' + id
      }))
    })
    wx.hideKeyboard()
    this.setData({ selectedItems })
  },

  closeSelected() {
    this.setData({ selectedItems: [] })
  },

  removeSelected(event) {
    const { tab, id } = event.currentTarget.dataset
    if (!this.data.selectedItems.some(item => item.tab === tab && item.id === id)) return
    this.selected[tab].delete(id)
    this.setData({ selectedItems: this.data.selectedItems.filter(item => item.tab !== tab || item.id !== id) })
    this.showOptions(this.data.items.length)
  },

  async save() {
    if (!this.data.total || this.data.loading || this.data.saving || this.data.error || this.data.selectedItems.length) return
    this.setData({ saving: true })
    try {
      await api.savePreferences({
        stockIds: Array.from(this.selected.stocks),
        sectorIds: Array.from(this.selected.sectors)
      })
      if (this.data.editing) {
        const pages = getCurrentPages()
        if (pages.length > 1) {
          wx.navigateBack({
            success: () => wx.showToast({ title: '已保存关注', icon: 'success' }),
            fail: () => this.returnToBrief()
          })
          return
        }
      }
      this.returnToBrief()
    } catch (error) {
      wx.showToast({ title: error.message || '暂时无法保存，请重试', icon: 'none' })
      this.setData({ saving: false })
    }
  },

  returnToBrief() {
    wx.redirectTo({
      url: '/pages/brief/index',
      fail: () => this.setData({ saving: false })
    })
  }
})

},
"pages/detail/index": function(module) {
const api = load("services/api")
const { readingRuns, sectorArt, detailUrl, sourceUrl } = load("utils/presentation")
const { reportRecord, editionItem, recentReport } = load("utils/report")

function stockSourceRows(sources) {
  return sources.map(source => ({ id: source.key, title: source.title, source }))
}

Page({
  data: {
    loading: true,
    error: '',
    item: null,
    kind: '',
    dateText: '',
    updateText: ''
  },

  onLoad(params) {
    const { kind, reportId, id } = params
    if ((kind !== 'stock' && kind !== 'sector') || !reportId || !id) {
      this.setData({ loading: false, error: '没有找到这条早报。' })
      return
    }
    this.params = { kind, reportId, id }
    this.setData({ kind })
    return this.load()
  },

  async load() {
    if (!this.params) return
    this.setData({ loading: true, error: '' })
    const { kind, reportId, id } = this.params
    try {
      const recent = recentReport(reportId)
      let report
      try {
        report = reportRecord(await api.getBrief(reportId), api.isDemo)
      } catch (error) {
        if (!editionItem(recent, kind, id)) throw error
      }
      if (!report || report.id !== reportId || !editionItem(report, kind, id)) report = recent
      const entry = editionItem(report, kind, id)
      if (!entry) {
        this.setData({ loading: false, item: null })
        return
      }
      const snapshot = entry.marketSnapshot
      const firstStory = kind === 'stock' ? entry.sources[0] : entry.news[0]
      const lead = kind === 'stock' ? entry.reason : entry.summary
      const item = kind === 'stock'
        ? {
            ...entry,
            lead,
            showLead: Boolean(entry.explanation || (lead && (!firstStory || lead !== firstStory.title))),
            sourceGroups: [
              { title: '本期消息', rows: stockSourceRows(entry.sources) },
              { title: '往期披露', rows: stockSourceRows(entry.backgroundSources) }
            ]
          }
        : {
            ...entry,
            lead,
            showLead: Boolean(entry.explanation || (lead && (!firstStory || lead !== firstStory.title))),
            marketSnapshot: snapshot && {
              ...snapshot,
              label: snapshot.stocks.every(stock => stock.closeLabel === '昨收') ? '代表股昨收' : '代表股收盘行情',
              sharedDate: snapshot.stocks.every(stock => stock.closeDate === snapshot.stocks[0].closeDate)
                ? snapshot.stocks[0].closeDate : ''
            },
            sourceGroups: [
              { title: '本期消息', rows: entry.news },
              { title: '往期披露', rows: entry.backgroundNews }
            ],
            relatedStocks: (entry.relatedStocks || []).filter(stock => report.stocks.some(row => row.id === stock.id))
          }
      this.setData({
        loading: false,
        item,
        leadRuns: readingRuns(lead || ''),
        art: kind === 'sector' ? sectorArt(entry.id) : '',
        dateText: report.dateText,
        updateText: report.updateText
      })
    } catch (error) {
      this.setData({ loading: false, error: error.message || '详情加载失败。' })
    }
  },

  openSource(event) {
    const { kind, reportId, id } = this.params
    const { sourceId } = event.currentTarget.dataset
    if (!sourceId) return
    wx.navigateTo({ url: sourceUrl(kind, reportId, sourceId, id) })
  },

  openStock(event) {
    wx.navigateTo({ url: detailUrl('stock', this.params.reportId, event.currentTarget.dataset.id) })
  },

  goBack() {
    if (getCurrentPages().length > 1) wx.navigateBack()
    else wx.reLaunch({ url: '/pages/brief/index' })
  }
})

},
"pages/source/index": function(module) {
const api = load("services/api")
const { copySourceLink } = load("utils/presentation")
const { reportRecord, editionSource, recentReport } = load("utils/report")

Page({
  data: { entry: null, loading: true, error: '' },

  onLoad({ reportId, kind, id, sourceId }) {
    this.params = { reportId, kind, id, sourceId }
    this.load()
  },

  async load() {
    const { reportId, kind, id, sourceId } = this.params
    this.setData({ loading: true, error: '' })
    try {
      if (!reportId || !sourceId || !['stock', 'sector', 'market'].includes(kind) || (kind !== 'market' && !id)) {
        throw new Error('这条消息暂不可见。')
      }
      const recent = editionSource(recentReport(reportId), kind, id, sourceId)
      let entry
      try {
        const report = reportRecord(await api.getBrief(reportId), api.isDemo)
        if (report && report.id === reportId) entry = editionSource(report, kind, id, sourceId)
      } catch (error) {
        if (!recent) throw error
      }
      entry = entry || recent
      if (!entry) throw new Error('这条消息暂不可见。')
      this.setData({ entry, loading: false })
    } catch (error) {
      this.setData({ loading: false, error: error.message || '消息加载失败，请重试。' })
    }
  },

  copySource() {
    copySourceLink(this.data.entry && this.data.entry.url)
  }
})

}
};