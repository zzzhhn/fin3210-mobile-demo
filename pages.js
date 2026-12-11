const useService = false;
const titles = {"pages/brief/index":"盘前早报","pages/picker/index":"选择关注","pages/detail/index":"早报详情","pages/source/index":"消息详情"};
const templates = (()=>{var G={};var R={};var X=function(a){return a==null?Object.create(null):a};var Y=function(a){return a==null?'':String(a)};var Z=function(a,b){if(a===true)return true;if(a)return a[b]};var P=function(a){return typeof a==='function'?a:()=>{}};var Q={a:function(a){for(var i=0;i<a.length;i++)if(a[i])return a},b:function(b){var a=Object.values(b);for(var i=0;i<a.length;i++)if(a[i])return a}};G["pages/brief/index"]=(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U,A)=>{if(typeof R.setEventListenerWrapper==='function')R.setEventListenerWrapper(Q.C);var L=R.c,M=R.m,O=R.r,K=U===true,e,g=(C,T)=>{C||K||U.dateText?T(Y(D.dateText)):T()},f=(C,T,E)=>{if(e===1){E("text",{},(N,C)=>{if(C)L(N,"edition-date")},g)}},h=(C,T)=>{var $A=D.updateText;C||K||!!U.updateText||($A?!!U.updateText||undefined:undefined)?T(Y($A?D.updateText+" 发布":"交易日 09:00 更新"),(N)=>{A["updateText"][0]=A["updateText"][1]=(D,E,T)=>{var $B=D.updateText;T(N,Y($B?D.updateText+" 发布":"交易日 09:00 更新"))}}):T()},d=(C,T,E,B)=>{e=D.dateText?1:0;B(e,f);E("text",{},(N,C)=>{if(C)L(N,"edition-time")},h)},i=(C,T)=>{C?T("管理关注"):T()},c=(C,T,E)=>{E("view",{},(N,C)=>{},d);E("button",{},(N,C)=>{if(C)L(N,"link-button manage");if(C)O(N,"bindtap","editPreferences");if(C||K||U.tab)R.d(N,"tab",D.tab,!0)},i)},j,m=(C,T)=>{C?T("早报重点"):T()},o=(C,p,q,r,s,t,T,E,B)=>{var u,w=(C,T)=>{C||K||Z(r,"text")?T(Y(X(p).text)):T()},x=(C,T)=>{C||K||Z(r,"text")?T(Y(X(p).text)):T()},v=(C,T,E)=>{if(u===1){E("text",{},(N,C)=>{if(C)L(N,"focus-link");if(C)O(N,"bindtap","openFocusLink");if(C)O(N,"role","link");if(C)O(N,"tabindex","0");if(C||K||Z(r,"kind"))R.d(N,"kind",X(p).kind,!0);if(C||K||Z(r,"id"))R.d(N,"id",X(p).id,!0)},w)}else{E("text",{},(N,C)=>{},x)}};u=X(p).kind?1:0;B(u,v);s=undefined;r=undefined},n=(C,T,E,B,F)=>{F(D.focus,"key",C||K?undefined:U.focus,[0,"focus"],o)},l=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"market-heading")},m);E("text",{},(N,C)=>{if(C)L(N,"focus-paragraph");if(C)O(N,"space","ensp")},n)},k=(C,T,E)=>{if(j===1){E("view",{},(N,C)=>{if(C)L(N,"brief-focus")},l)}},p,t=(C,T)=>{C?T("大盘概览"):T()},u,w=(C,T)=>{C||K||Z(U.market,"closeLabel")?T(Y(X(D.market).closeLabel)):T()},v=(C,T,E)=>{if(u===1){E("text",{},(N,C)=>{if(C)L(N,"market-date")},w)}},s=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"market-heading")},t);u=X(X(D.market).indices).length?1:0;B(u,v)},x,A0=(C,B0,C0,D0,E0,F0,T,E)=>{var H0=(C,T)=>{C||K||Z(D0,"name")?T(Y(X(B0).name)):T()},J0=(C,T)=>{C||K||Z(D0,"closeText")?T(Y(X(B0).closeText)):T()},K0=(C,T)=>{C||K||Z(D0,"changeText")?T(Y(X(B0).changeText)):T()},I0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"index-close")},J0);E("text",{},(N,C)=>{if(C||K||!!Z(D0,"changeColor")||undefined)L(N,"quote-change index-change "+Y(X(B0).changeColor))},K0)},G0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"index-name")},H0);E("view",{},(N,C)=>{if(C)L(N,"index-values")},I0)};E("view",{},(N,C)=>{if(C)L(N,"market-index")},G0);E0=undefined;D0=undefined},z=(C,T,E,B,F)=>{F(X(D.market).indices,"id",C||K?undefined:Z(U.market,"indices"),[0,"market","indices"],A0)},y=(C,T,E)=>{if(x===1){E("view",{},(N,C)=>{if(C)L(N,"market-indices")},z)}},B0,E0=(C,F0,G0,H0,I0,J0,T,E,B)=>{var K0,O0=(C,T)=>{C||K||Z(H0,"title")?T(Y(X(F0).title)):T()},P0,S0,U0=(C,T)=>{C||K||Z(H0,"byline")?T(Y(X(F0).byline)):T()},T0=(C,T,E)=>{if(S0===1){E("text",{},(N,C)=>{},U0)}},V0,X0=(C,T)=>{C||K||Z(H0,"impactText")?T(Y(X(F0).impactText)):T()},W0=(C,T,E)=>{if(V0===1){E("text",{},(N,C)=>{if(C||K||!!Z(H0,"impactColor")||undefined)L(N,"market-impact "+Y(X(F0).impactColor))},X0)}},R0=(C,T,E,B)=>{S0=X(F0).byline?1:0;B(S0,T0);V0=X(F0).impactText?1:0;B(V0,W0)},Q0=(C,T,E)=>{if(P0===1){E("view",{},(N,C)=>{if(C)L(N,"market-news-meta")},R0)}},N0=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"market-news-title")},O0);P0=X(F0).byline||X(F0).impactText?1:0;B(P0,Q0)},Y0=(C,T)=>{C?T("›"):T()},M0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"market-news-copy")},N0);E("text",{},(N,C)=>{if(C)L(N,"arrow")},Y0)},L0=(C,T,E)=>{if(K0===1){E("view",{},(N,C)=>{if(C)L(N,"market-news-link");if(C)O(N,"bindtap","openMarketNews");if(C)O(N,"role","button");if(C)O(N,"tabindex","0");if(C||K||Z(H0,"id"))R.d(N,"sourceId",X(F0).id,!0)},M0)}};K0=G0<2||D.showAllMarketNews?1:0;B(K0,L0);I0=undefined;H0=undefined},F0,H0=(C,T)=>{var $A=D.showAllMarketNews;C||K||!!U.showAllMarketNews||($A?undefined:undefined)?T(Y($A?"收起要闻":"全部要闻")):T()},G0=(C,T,E)=>{if(F0===1){E("button",{},(N,C)=>{if(C)L(N,"link-button market-more");if(C)O(N,"bindtap","toggleMarketNews")},H0)}},D0=(C,T,E,B,F)=>{F(X(D.market).news,"id",C||K?undefined:Z(U.market,"news"),[0,"market","news"],E0);F0=X(X(D.market).news).length>2?1:0;B(F0,G0)},C0=(C,T,E)=>{if(B0===1){E("view",{},(N,C)=>{if(C)L(N,"market-news")},D0)}},r=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"market-head")},s);x=X(X(D.market).indices).length?1:0;B(x,y);B0=X(X(D.market).news).length?1:0;B(B0,C0)},q=(C,T,E)=>{if(p===1){E("view",{},(N,C)=>{if(C)L(N,"market")},r)}},J0=(C,T)=>{C?T("自选股"):T()},K0=(C,T)=>{C?T("板块"):T()},L0=(C)=>{},I0=(C,T,E)=>{E("button",{},(N,C)=>{var $A=D.tab==="stocks";if(C||K||!!(U.tab||($A?undefined:undefined))||undefined)L(N,"tab "+Y($A?"active":""));if(C)O(N,"bindtap","switchTab");if(C)R.d(N,"tab","stocks",!0)},J0);E("button",{},(N,C)=>{var $A=D.tab==="sectors";if(C||K||!!(U.tab||($A?undefined:undefined))||undefined)L(N,"tab "+Y($A?"active":""));if(C)O(N,"bindtap","switchTab");if(C)R.d(N,"tab","sectors",!0)},K0);E("view",{},(N,C)=>{var $A=D.tab==="sectors";if(C||K||!!(U.tab||($A?undefined:undefined))||undefined)L(N,"tab-indicator "+Y($A?"tab-indicator-right":""));if(C)O(N,"aria-hidden","true")},L0)},M0,P0=(C,T)=>{C?T("重试"):T()},O0=(C,T,E)=>{C?T("刷新失败，正在显示上次读到的早报。"):T();E("text",{},(N,C)=>{if(C)L(N,"retry-text");if(C)O(N,"bindtap","refresh")},P0)},N0=(C,T,E)=>{if(M0===1){E("view",{},(N,C)=>{if(C)L(N,"status-message")},O0)}},Q0,S0=(C,T)=>{C?T("正在加载早报…"):T()},U0=(C,T)=>{C?T("早报加载失败"):T()},V0=(C,T)=>{C||K||U.error?T(Y(D.error)):T()},W0=(C,T)=>{C?T("重试"):T()},T0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},U0);E("view",{},(N,C)=>{if(C)L(N,"secondary")},V0);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindtap","refresh")},W0)},Y0=(C,T)=>{C?T("早报尚未发布"):T()},Z0=(C,T)=>{C?T("交易日 09:00 更新，可稍后刷新。"):T()},a0=(C,T)=>{C?T("刷新"):T()},X0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},Y0);E("view",{},(N,C)=>{if(C)L(N,"secondary")},Z0);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindtap","refresh")},a0)},b0,f0=(C,T)=>{C?T("股票"):T()},g0=(C,T)=>{C?T("昨收"):T()},h0=(C,T)=>{C?T("昨涨跌幅"):T()},i0=(C)=>{},j0=(C)=>{},e0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"ticker")},f0);E("text",{},(N,C)=>{if(C)L(N,"quote")},g0);E("text",{},(N,C)=>{if(C)L(N,"change")},h0);E("view",{},(N,C)=>{if(C)L(N,"signal")},i0);E("text",{},(N,C)=>{if(C)L(N,"arrow")},j0)},k0=(C,l0,m0,n0,o0,p0,T,E)=>{var t0=(C,T)=>{C||K||Z(n0,"name")?T(Y(X(l0).name)):T()},u0=(C,T)=>{C||K||Z(n0,"code")?T(Y(X(l0).code)):T()},s0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"item-name")},t0);E("text",{},(N,C)=>{if(C)L(N,"ticker-code")},u0)},v0=(C,T)=>{C||K||Z(n0,"closeText")?T(Y(X(l0).closeText)):T()},x0=(C,T)=>{C||K||Z(n0,"changeText")?T(Y(X(l0).changeText)):T()},w0=(C,T,E)=>{E("text",{},(N,C)=>{if(C||K||!!Z(n0,"changeColor")||undefined)L(N,"quote-change change-value "+Y(X(l0).changeColor))},x0)},y0=(C,T)=>{C||K||Z(n0,"outlookLabel")?T(Y(X(l0).outlookLabel)):T()},z0=(C,T)=>{C?T("›"):T()},r0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"ticker")},s0);E("text",{},(N,C)=>{if(C)L(N,"quote quote-value")},v0);E("view",{},(N,C)=>{if(C)L(N,"change")},w0);E("text",{},(N,C)=>{if(C||K||!!Z(n0,"outlookColor")||undefined)L(N,"signal direction "+Y(X(l0).outlookColor))},y0);E("text",{},(N,C)=>{if(C)L(N,"arrow")},z0)},A1,C1=(C,T)=>{var $A=X(l0).hasNews;C||K||!!Z(n0,"hasNews")||($A?Z(n0,"reason"):undefined)?T(Y($A?X(l0).reason:"本期暂无相关消息")):T()},B1=(C,T,E)=>{if(A1===1){E("view",{},(N,C)=>{if(C)L(N,"row-reason")},C1)}},q0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"row-main")},r0);A1=!X(l0).hasNews||X(l0).reason?1:0;B(A1,B1)};E("view",{},(N,C)=>{if(C)L(N,"feed-row");if(C)O(N,"bindtap","openItem");if(C)O(N,"role","button");if(C)O(N,"tabindex","0");if(C||K||!!(Z(n0,"name")||Z(n0,"code")||Z(n0,"closeText")||Z(n0,"changeText")||Z(n0,"outlookLabel")||Z(n0,"reason"))||undefined)O(N,"aria-label",X(l0).name+" "+X(l0).code+" 昨收 "+X(l0).closeText+" 昨涨跌幅 "+X(l0).changeText+" "+X(l0).outlookLabel+" "+X(l0).reason);if(C)R.d(N,"kind","stock",!0);if(C||K||Z(n0,"id"))R.d(N,"id",X(l0).id,!0)},q0);o0=undefined;n0=undefined},d0=(C,T,E,B,F)=>{E("view",{},(N,C)=>{if(C)L(N,"feed-columns");if(C)O(N,"aria-hidden","true")},e0);F(X(D.report).stocks,"id",C||K?undefined:Z(U.report,"stocks"),[0,"report","stocks"],k0)},m0=(C,T)=>{var $A=D.hasStocks;C||K||!!U.hasStocks||($A?undefined:undefined)?T(Y($A?"本期暂无自选股数据":"还没有关注股票")):T()},n0=(C,T)=>{var $A=D.hasStocks;C||K||!!U.hasStocks||($A?undefined:undefined)?T(Y($A?"刷新":"添加自选股")):T()},l0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},m0);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");var $A=D.hasStocks;if(C||K||!!U.hasStocks||($A?undefined:undefined))O(N,"bindtap",$A?"refresh":"editPreferences")},n0)},c0=(C,T,E)=>{if(b0===1){E("view",{},(N,C)=>{if(C)L(N,"feed")},d0)}else{E("view",{},(N,C)=>{if(C)L(N,"state")},l0)}},o0,r0=(C,s0,t0,u0,v0,w0,T,E)=>{var z0=(C,T)=>{C||K||Z(u0,"name")?T(Y(X(s0).name)):T()},A1,C1=(C,T)=>{C||K||!!Z(Z(u0,"news"),"length")||undefined?T(Y(Y(X(X(s0).news).length)+" 条重点")):T()},B1=(C,T,E)=>{if(A1===1){E("text",{},(N,C)=>{if(C)L(N,"news-count")},C1)}},D1=(C,T)=>{C?T("›"):T()},y0=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"item-name")},z0);A1=X(X(s0).news).length?1:0;B(A1,B1);E("text",{},(N,C)=>{if(C)L(N,"arrow")},D1)},E1,G1=(C,T)=>{var $A=X(X(s0).news).length;C||K||!!Z(Z(u0,"news"),"length")||($A?Z(u0,"summary"):undefined)?T(Y($A?X(s0).summary:"本期暂无相关消息")):T()},F1=(C,T,E)=>{if(E1===1){E("view",{},(N,C)=>{if(C)L(N,"row-reason")},G1)}},x0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"sector-main")},y0);E1=X(s0).summary||!X(X(s0).news).length?1:0;B(E1,F1)};E("view",{},(N,C)=>{if(C)L(N,"feed-row");if(C)O(N,"bindtap","openItem");if(C)O(N,"role","button");if(C)O(N,"tabindex","0");if(C)R.d(N,"kind","sector",!0);if(C||K||Z(u0,"id"))R.d(N,"id",X(s0).id,!0)},x0);v0=undefined;u0=undefined},q0=(C,T,E,B,F)=>{F(X(D.report).sectors,"id",C||K?undefined:Z(U.report,"sectors"),[0,"report","sectors"],r0)},t0=(C,T)=>{var $A=D.hasSectors;C||K||!!U.hasSectors||($A?undefined:undefined)?T(Y($A?"本期暂无板块数据":"还没有关注板块")):T()},u0=(C,T)=>{var $A=D.hasSectors;C||K||!!U.hasSectors||($A?undefined:undefined)?T(Y($A?"刷新":"添加板块")):T()},s0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},t0);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");var $A=D.hasSectors;if(C||K||!!U.hasSectors||($A?undefined:undefined))O(N,"bindtap",$A?"refresh":"editPreferences");if(C)R.d(N,"tab","sectors",!0)},u0)},p0=(C,T,E)=>{if(o0===1){E("view",{},(N,C)=>{if(C)L(N,"feed")},q0)}else{E("view",{},(N,C)=>{if(C)L(N,"state")},s0)}},R0=(C,T,E,B)=>{if(Q0===1){E("view",{},(N,C)=>{if(C)L(N,"state")},S0)}else if(Q0===2){E("view",{},(N,C)=>{if(C)L(N,"state")},T0)}else if(Q0===3){E("view",{},(N,C)=>{if(C)L(N,"state")},X0)}else if(Q0===4){b0=X(X(D.report).stocks).length?1:0;B(b0,c0)}else{o0=X(X(D.report).sectors).length?1:0;B(o0,p0)}},b=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"brief-top")},c);j=D.focus?1:0;B(j,k);p=D.market?1:0;B(p,q);E("view",{},(N,C)=>{if(C)L(N,"tabs brief-tabs")},I0);M0=D.error&&D.report?1:0;B(M0,N0);Q0=D.loading?1:D.error&&!D.report?2:!D.report?3:D.tab==="stocks"?4:0;B(Q0,R0)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"screen brief")},b);C=!1;U=Object.create(null);K=!1};A=A||{"updateText":new Array(2)};return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})();G["pages/picker/index"]=(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U,A)=>{if(typeof R.setEventListenerWrapper==='function')R.setEventListenerWrapper(Q.C);var L=R.c,M=R.m,O=R.r,K=U===true,b=(C)=>{},d,f=(C,T)=>{C?T("保存后，当前早报即时更新。"):T()},i=(C,T)=>{var $A=D.activeTab==="sectors";C||K||!!(U.activeTab||($A?undefined:undefined))||undefined?T(Y("第 "+Y($A?"1":"2")+" 步，共 2 步")):T()},j=(C,T)=>{var $A=D.activeTab==="sectors";C||K||!!U.activeTab||($A?undefined:undefined)?T(Y($A?"想关注哪些板块？":"想关注哪些股票？")):T()},h=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"picker-step")},i);E("view",{},(N,C)=>{if(C)L(N,"picker-title")},j)},k,m=(C,T)=>{var $A=D.sectorCount;C||K||!!U.sectorCount||($A?undefined:undefined)?T(Y($A?"继续选股票":"直接搜股票")):T()},l=(C,T,E)=>{if(k===1){E("button",{},(N,C)=>{if(C)L(N,"link-button picker-shortcut");if(C)O(N,"bindtap","openStockSearch")},m)}},g=(C,T,E,B)=>{E("view",{},(N,C)=>{},h);k=D.activeTab==="sectors"?1:0;B(k,l)},e=(C,T,E)=>{if(d===1){E("view",{},(N,C)=>{if(C)L(N,"picker-intro")},f)}else{E("view",{},(N,C)=>{if(C)L(N,"picker-guide")},g)}},o=(C,p,q,r,s,t,T,E)=>{var v,x=(C,T)=>{var $A=p==="stocks";C||K||!!r||($A?U.stockCount:U.sectorCount)?T(Y($A?D.stockCount:D.sectorCount)):T()},w=(C,T,E)=>{if(v===1){E("text",{},(N,C)=>{if(C)L(N,"tab-count")},x)}},u=(C,T,E,B)=>{var $A=p==="stocks";C||K||!!r||($A?undefined:undefined)?T(Y($A?"自选股":"板块")):T();var $B=p==="stocks";v=($B?D.stockCount:D.sectorCount)?1:0;B(v,w)};E("button",{},(N,C)=>{var $A=D.activeTab===p;if(C||K||!!(U.activeTab||r||($A?undefined:undefined))||undefined)L(N,"tab "+Y($A?"active":""));if(C)O(N,"bindtap","switchTab");if(C||K||r)R.d(N,"tab",p,!0)},u);s=undefined;r=undefined},p=(C)=>{},n=(C,T,E,B,F)=>{var $A=D.editing;F($A?["stocks","sectors"]:["sectors","stocks"],"*this",C||K?undefined:!!U.editing||($A?Q.a([]):Q.a([])),null,o);E("view",{},(N,C)=>{var $C=D.editing;var $B=D.activeTab===($C?"sectors":"stocks");if(C||K||!!(U.activeTab||U.editing||($C?undefined:undefined)||($B?undefined:undefined))||undefined)L(N,"tab-indicator "+Y($B?"tab-indicator-right":""));if(C)O(N,"aria-hidden","true")},p)},q,s=(C,T)=>{C?T("正在加载选项…"):T()},u=(C,T)=>{C?T("加载失败"):T()},v=(C,T)=>{C||K||U.error?T(Y(D.error)):T()},w=(C,T)=>{C?T("重试"):T()},t=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},u);E("view",{},(N,C)=>{if(C)L(N,"secondary")},v);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindtap","loadOptions")},w)},y=(C)=>{},z=(C)=>{},A0,C0=(C,T)=>{C?T("×"):T()},B0=(C,T,E)=>{if(A0===1){E("button",{},(N,C)=>{if(C)L(N,"clear-search");if(C)O(N,"bindtap","clearSearch");if(C)O(N,"aria-label","清除搜索")},C0)}},x=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"search-icon")},y);E("input",{},(N,C)=>{if(C)L(N,"search-input");if(C||K||U.query)O(N,"value",D.query);if(C||K||U.searchFocused)O(N,"focus",D.searchFocused);if(C)O(N,"bindblur","blurSearch");var $A=D.activeTab==="stocks";if(C||K||!!U.activeTab||($A?undefined:undefined))O(N,"placeholder",$A?"搜索股票名称或代码":"搜索板块名称");if(C)O(N,"placeholder-class","search-placeholder");if(C)O(N,"confirm-type","search")},z);A0=D.query?1:0;B(A0,B0)},D0,G0=(C,H0,I0,J0,K0,L0,T,E)=>{var O0=(C,T)=>{C||K||Z(J0,"name")?T(Y(X(H0).name)):T()},P0,R0=(C,T)=>{C||K||Z(J0,"code")?T(Y(X(H0).code)):T()},Q0=(C,T,E)=>{if(P0===1){E("text",{},(N,C)=>{if(C)L(N,"choice-code")},R0)}},N0=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"choice-name")},O0);P0=X(H0).code?1:0;B(P0,Q0)},S0=(C,T)=>{var $A=X(H0).selected;C||K||!!Z(J0,"selected")||($A?undefined:undefined)?T(Y($A?"✓":"")):T()},M0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"choice-copy")},N0);E("text",{},(N,C)=>{var $A=X(H0).selected;if(C||K||!!(Z(J0,"selected")||($A?undefined:undefined))||undefined)L(N,"checkmark "+Y($A?"checked":""));if(C)O(N,"aria-hidden","true")},S0)};E("view",{},(N,C)=>{if(C)L(N,"choice");if(C)O(N,"bindtap","toggle");if(C)O(N,"hover-class","choice-pressed");if(C)O(N,"role","button");if(C)O(N,"tabindex","0");var $A=X(H0).selected;if(C||K||!!(Z(J0,"name")||Z(J0,"selected")||($A?undefined:undefined))||undefined)O(N,"aria-label",Y(X(H0).name)+"，"+Y($A?"已选":"未选"));if(C||K||Z(J0,"id"))R.d(N,"id",X(H0).id,!0);if(C||K||U.activeTab)R.d(N,"tab",D.activeTab,!0)},M0);K0=undefined;J0=undefined},F0=(C,T,E,B,F)=>{F(D.items,"id",C||K?undefined:U.items,[0,"items"],G0)},I0=(C,T)=>{var $A=D.query;var $B=D.activeTab==="stocks";var $C=D.activeTab==="stocks";C||K||!!U.query||($A?!!U.activeTab||($B?undefined:undefined):!!U.activeTab||($C?undefined:undefined))?T(Y($A?$B?"没找到相关股票":"没找到相关板块":$C?"股票目录暂无数据":"板块目录暂无数据")):T()},J0,L0=(C,T)=>{var $A=D.activeTab==="stocks";C||K||!!U.activeTab||($A?undefined:undefined)?T(Y($A?"试试股票简称或六位代码":"试试更短的板块名称")):T()},K0=(C,T,E)=>{if(J0===1){E("view",{},(N,C)=>{if(C)L(N,"secondary")},L0)}},H0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},I0);J0=D.query?1:0;B(J0,K0)},E0=(C,T,E)=>{if(D0===1){E("view",{},(N,C)=>{if(C)L(N,"choices")},F0)}else{E("view",{},(N,C)=>{if(C)L(N,"state")},H0)}},r=(C,T,E,B)=>{if(q===1){E("view",{},(N,C)=>{if(C)L(N,"state")},s)}else if(q===2){E("view",{},(N,C)=>{if(C)L(N,"state")},t)}else{E("view",{},(N,C)=>{if(C)L(N,"search")},x);D0=X(D.items).length?1:0;B(D0,E0)}},c=(C,T,E,B)=>{d=D.editing?1:0;B(d,e);E("view",{},(N,C)=>{if(C)L(N,"tabs picker-tabs")},n);q=D.loading?1:D.error?2:0;B(q,r)},N0,P0=(C,T)=>{C||K||!!(U.stockCount||U.sectorCount)||undefined?T(Y("已选 "+Y(D.stockCount)+" 只股票 · "+Y(D.sectorCount)+" 个板块")):T()},Q0=(C,T)=>{C?T("尚未选择"):T()},O0=(C,T,E)=>{if(N0===1){E("button",{},(N,C)=>{if(C)L(N,"selected-line selected-trigger");if(C)O(N,"bindtap","openSelected");if(C||K||!!(U.loading||U.saving||U.error)||undefined)O(N,"disabled",!!(D.loading||D.saving||!!D.error));if(C||K||!!(U.stockCount||U.sectorCount)||undefined)O(N,"aria-label","查看已选关注，"+Y(D.stockCount)+" 只股票，"+Y(D.sectorCount)+" 个板块")},P0)}else{E("view",{},(N,C)=>{if(C)L(N,"selected-line")},Q0)}},R0=(C,T)=>{var $A=D.editing;C||K||!!U.editing||($A?undefined:undefined)?T(Y($A?"保存关注":"开始看早报")):T()},M0=(C,T,E,B)=>{N0=D.total?1:0;B(N0,O0);E("button",{},(N,C)=>{if(C)L(N,"button-primary picker-save");if(C||K||!!(U.total||U.loading||U.saving||U.error)||undefined)O(N,"disabled",!!(!D.total||D.loading||D.saving||D.error));if(C||K||U.saving)O(N,"loading",D.saving);if(C)O(N,"bindtap","save")},R0)},S0,U0=(C)=>{},X0=(C,T)=>{C?T("已选关注"):T()},Y0=(C,T)=>{C?T("完成"):T()},W0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"selected-title")},X0);E("button",{},(N,C)=>{if(C)L(N,"link-button selected-action");if(C)O(N,"bindtap","closeSelected")},Y0)},a0=(C,b0,c0,d0,e0,f0,T,E)=>{var i0=(C,T)=>{C||K||Z(d0,"name")?T(Y(X(b0).name)):T()},j0=(C,T)=>{var $A=X(b0).tab==="stocks";C||K||!!Z(d0,"tab")||($A?Z(d0,"code"):undefined)?T(Y($A?X(b0).code:"板块")):T()},h0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"choice-name")},i0);E("text",{},(N,C)=>{if(C)L(N,"choice-code")},j0)},k0=(C,T)=>{C?T("移除"):T()},g0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"choice-copy")},h0);E("button",{},(N,C)=>{if(C)L(N,"link-button selected-action remove-selection");if(C)O(N,"bindtap","removeSelected");if(C||K||!!Z(d0,"name")||undefined)O(N,"aria-label","移除"+Y(X(b0).name));if(C||K||Z(d0,"tab"))R.d(N,"tab",X(b0).tab,!0);if(C||K||Z(d0,"id"))R.d(N,"id",X(b0).id,!0)},k0)};E("view",{},(N,C)=>{if(C)L(N,"selected-row")},g0);e0=undefined;d0=undefined},Z0=(C,T,E,B,F)=>{F(D.selectedItems,"key",C||K?undefined:U.selectedItems,[0,"selectedItems"],a0)},V0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"selected-head")},W0);E("scroll-view",{},(N,C)=>{if(C)L(N,"selected-list");if(C)O(N,"scroll-y",true)},Z0)},T0=(C,T,E)=>{if(S0===1){E("view",{},(N,C)=>{if(C)L(N,"selected-backdrop");if(C)O(N,"bindtap","closeSelected");if(C)O(N,"aria-hidden","true")},U0);E("view",{},(N,C)=>{if(C)L(N,"selected-sheet")},V0)}},a=(C,T,E,B)=>{E("page-meta",{},(N,C)=>{var $A=X(D.selectedItems).length;if(C||K||!!Z(U.selectedItems,"length")||($A?undefined:undefined))O(N,"page-style",$A?"overflow: hidden;":"")},b);E("view",{},(N,C)=>{if(C)L(N,"screen picker");if(C||K||!!Z(U.selectedItems,"length")||undefined)O(N,"aria-hidden",!!X(D.selectedItems).length)},c);E("view",{},(N,C)=>{if(C)L(N,"picker-footer");if(C||K||!!Z(U.selectedItems,"length")||undefined)O(N,"aria-hidden",!!X(D.selectedItems).length)},M0);S0=X(D.selectedItems).length?1:0;B(S0,T0);C=!1;U=Object.create(null);K=!1};A=A||{};return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})();G["pages/detail/index"]=(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U,A)=>{if(typeof R.setEventListenerWrapper==='function')R.setEventListenerWrapper(Q.C);var L=R.c,M=R.m,O=R.r,K=U===true,c,e=(C,T)=>{C?T("正在加载详情…"):T()},g=(C,T)=>{C||K||!!U.error||undefined?T(Y(D.error||"这条早报暂不可见")):T()},h,j=(C,T)=>{C?T("重试"):T()},i=(C,T,E)=>{if(h===1){E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindtap","load")},j)}},k=(C,T)=>{C?T("返回早报"):T()},f=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},g);h=D.error&&D.kind?1:0;B(h,i);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindtap","goBack")},k)},m=(C,T)=>{C||K||!!(U.dateText||U.updateText)||undefined?T(Y(Y(D.dateText)+" "+Y(D.updateText))):T()},l=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"overline")},m)},n=(C,T)=>{C||K||Z(U.item,"name")?T(Y(X(D.item).name)):T()},o,r=(C,T)=>{C||K||Z(U.item,"code")?T(Y(X(D.item).code)):T()},t=(C,T)=>{C?T("昨收 "):T()},s=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"muted")},t);C||K||Z(U.item,"closeText")?T(Y(X(D.item).closeText)):T()},u,w=(C,T)=>{C||K||Z(U.item,"changeText")?T(Y(X(D.item).changeText)):T()},v=(C,T,E)=>{if(u===1){E("text",{},(N,C)=>{if(C||K||!!Z(U.item,"changeColor")||undefined)L(N,"quote-change stock-change "+Y(X(D.item).changeColor))},w)}},x=(C,T)=>{C||K||Z(U.item,"outlookLabel")?T(Y(X(D.item).outlookLabel)):T()},q=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"muted")},r);E("text",{},(N,C)=>{if(C)L(N,"stock-quote")},s);u=X(D.item).changeText!=="—"?1:0;B(u,v);E("view",{},(N,C)=>{if(C||K||!!Z(U.item,"outlookColor")||undefined)L(N,"direction "+Y(X(D.item).outlookColor))},x)},p=(C,T,E)=>{if(o===1){E("view",{},(N,C)=>{if(C)L(N,"stock-meta")},q)}},y,B0,D0=(C,T)=>{C||K||!!Z(Z(U.item,"priceSource"),"publisher")||undefined?T(Y(" · "+Y(X(X(D.item).priceSource).publisher))):T()},C0=(C,T,E)=>{if(B0===1){E("text",{},(N,C)=>{},D0)}},A0=(C,T,E,B)=>{C||K||!!Z(U.item,"closeDate")||undefined?T(Y("\n      收盘日期 "+Y(X(D.item).closeDate))):T();B0=X(X(D.item).priceSource).publisher?1:0;B(B0,C0)},z=(C,T,E)=>{if(y===1){E("view",{},(N,C)=>{if(C)L(N,"quote-date")},A0)}},E0,G0=(C,T)=>{C?T("本期暂无相关消息"):T()},F0=(C,T,E)=>{if(E0===1){E("view",{},(N,C)=>{if(C)L(N,"detail-section secondary")},G0)}},H0,K0=(C,T)=>{var $A=D.kind==="sector";C||K||!!U.kind||($A?undefined:undefined)?T(Y($A?"板块要点":"盘前要点")):T()},L0=(C,T)=>{var $A=D.kind==="stock";C||K||!!U.kind||($A?Z(U.item,"reason"):Z(U.item,"summary"))?T(Y($A?X(D.item).reason:X(D.item).summary)):T()},M0,O0=(C,T)=>{C||K||Z(U.item,"explanation")?T(Y(X(D.item).explanation)):T()},N0=(C,T,E)=>{if(M0===1){E("view",{},(N,C)=>{if(C)L(N,"explanation")},O0)}},J0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"section-title")},K0);E("view",{},(N,C)=>{if(C)L(N,"lead")},L0);M0=X(D.item).explanation?1:0;B(M0,N0)},I0=(C,T,E)=>{if(H0===1){E("view",{},(N,C)=>{if(C)L(N,"detail-section")},J0)}},P0,S0=(C,T)=>{C?T("代表股昨收"):T()},T0=(C,T)=>{C||K||!!(Z(Z(U.item,"marketSnapshot"),"date")||Z(Z(U.item,"marketSnapshot"),"publisher"))||undefined?T(Y(Y(X(X(D.item).marketSnapshot).date)+" · "+Y(X(X(D.item).marketSnapshot).publisher))):T()},V0=(C,W0,X0,Y0,Z0,a0,T,E)=>{var d0=(C,T)=>{C||K||Z(Y0,"name")?T(Y(X(W0).name)):T()},e0=(C,T)=>{C||K||Z(Y0,"code")?T(Y(X(W0).code)):T()},c0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"source-title")},d0);E("view",{},(N,C)=>{if(C)L(N,"source-meta")},e0)},f0=(C,T)=>{C||K||Z(Y0,"closeText")?T(Y(X(W0).closeText)):T()},h0=(C,T)=>{C||K||Z(Y0,"changeText")?T(Y(X(W0).changeText)):T()},g0=(C,T,E)=>{E("text",{},(N,C)=>{if(C||K||!!Z(Y0,"changeColor")||undefined)L(N,"quote-change stock-change "+Y(X(W0).changeColor))},h0)},b0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"source-text")},c0);E("text",{},(N,C)=>{if(C)L(N,"stock-quote")},f0);E("view",{},(N,C)=>{if(C)L(N,"representative-change")},g0)};E("view",{},(N,C)=>{if(C)L(N,"source source-link representative-stock")},b0);Z0=undefined;Y0=undefined},U0=(C,T,E,B,F)=>{F(X(X(D.item).marketSnapshot).stocks,"id",C||K?undefined:Z(Z(U.item,"marketSnapshot"),"stocks"),[0,"item","marketSnapshot","stocks"],V0)},R0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"section-title")},S0);E("view",{},(N,C)=>{if(C)L(N,"quote-date")},T0);E("view",{},(N,C)=>{if(C)L(N,"source-list")},U0)},Q0=(C,T,E)=>{if(P0===1){E("view",{},(N,C)=>{if(C)L(N,"detail-section")},R0)}},W0=(C,X0,Y0,Z0,a0,b0,T,E,B)=>{var c0,f0=(C,T)=>{C||K||Z(Z0,"title")?T(Y(X(X0).title)):T()},h0=(C,i0,j0,k0,l0,m0,T,E)=>{var p0=(C,T)=>{C||K||Z(k0,"title")?T(Y(X(i0).title)):T()},q0,s0=(C,T)=>{C||K||Z(Z(k0,"source"),"byline")?T(Y(X(X(i0).source).byline)):T()},r0=(C,T,E)=>{if(q0===1){E("view",{},(N,C)=>{if(C)L(N,"source-meta")},s0)}},t0,v0=(C,T)=>{C||K||Z(k0,"summary")?T(Y(X(i0).summary)):T()},u0=(C,T,E)=>{if(t0===1){E("view",{},(N,C)=>{if(C)L(N,"news-summary")},v0)}},o0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"source-title")},p0);q0=X(X(i0).source).byline?1:0;B(q0,r0);t0=X(i0).summary?1:0;B(t0,u0)},w0,y0=(C,T)=>{C?T("›"):T()},x0=(C,T,E)=>{if(w0===1){E("text",{},(N,C)=>{if(C)L(N,"arrow")},y0)}},n0=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"source-text")},o0);w0=X(i0).source?1:0;B(w0,x0)};E("view",{},(N,C)=>{if(C)L(N,"source source-link");if(C)O(N,"bindtap","openSource");var $A=X(i0).source;if(C||K||!!Z(k0,"source")||($A?undefined:undefined))O(N,"role",$A?"button":"group");var $B=X(i0).source;if(C||K||!!Z(k0,"source")||($B?undefined:undefined))O(N,"tabindex",$B?0: -1);if(C||K||Z(Z(k0,"source"),"id"))R.d(N,"sourceId",X(X(i0).source).id,!0)},n0);l0=undefined;k0=undefined},g0=(C,T,E,B,F)=>{F(X(X0).rows,"id",C||K?undefined:Z(Z0,"rows"),[...b0,"rows"],h0)},e0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"section-title")},f0);E("view",{},(N,C)=>{if(C)L(N,"source-list")},g0)},d0=(C,T,E)=>{if(c0===1){E("view",{},(N,C)=>{if(C)L(N,"detail-section")},e0)}};c0=X(X(X0).rows).length?1:0;B(c0,d0);a0=undefined;Z0=undefined},X0,a0=(C,T)=>{C?T("相关自选股"):T()},c0=(C,d0,e0,f0,g0,h0,T,E)=>{var j0=(C,T)=>{C||K||Z(f0,"name")?T(Y(X(d0).name)):T()},k0=(C,T)=>{C||K||Z(f0,"code")?T(Y(X(d0).code)):T()},l0=(C,T)=>{C?T("›"):T()},i0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"source-title")},j0);E("text",{},(N,C)=>{if(C)L(N,"source-meta after-title")},k0);E("text",{},(N,C)=>{if(C)L(N,"arrow")},l0)};E("button",{},(N,C)=>{if(C)L(N,"related-stock source");if(C)O(N,"bindtap","openStock");if(C||K||Z(f0,"id"))R.d(N,"id",X(d0).id,!0)},i0);g0=undefined;f0=undefined},b0=(C,T,E,B,F)=>{F(X(D.item).relatedStocks,"id",C||K?undefined:Z(U.item,"relatedStocks"),[0,"item","relatedStocks"],c0)},Z0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"section-title")},a0);E("view",{},(N,C)=>{if(C)L(N,"source-list")},b0)},Y0=(C,T,E)=>{if(X0===1){E("view",{},(N,C)=>{if(C)L(N,"detail-section")},Z0)}},d=(C,T,E,B,F)=>{if(c===1){E("view",{},(N,C)=>{if(C)L(N,"state")},e)}else if(c===2){E("view",{},(N,C)=>{if(C)L(N,"state")},f)}else{E("view",{},(N,C)=>{if(C)L(N,"detail-meta")},l);E("view",{},(N,C)=>{if(C)L(N,"title detail-title")},n);o=D.kind==="stock"?1:0;B(o,p);y=D.kind==="stock"&&X(D.item).closeDate?1:0;B(y,z);E0=!X(D.item).hasNews?1:0;B(E0,F0);H0=D.kind==="stock"&&X(D.item).hasNews||X(D.item).showLead?1:0;B(H0,I0);P0=D.kind==="sector"&&X(D.item).marketSnapshot&&X(X(X(D.item).marketSnapshot).stocks).length?1:0;B(P0,Q0);F(X(D.item).sourceGroups,"title",C||K?undefined:Z(U.item,"sourceGroups"),[0,"item","sourceGroups"],W0);X0=D.kind==="sector"&&X(X(D.item).relatedStocks).length?1:0;B(X0,Y0)}},b=(C,T,E,B)=>{c=D.loading?1:D.error||!D.item?2:0;B(c,d)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"screen detail")},b);C=!1;U=Object.create(null);K=!1};A=A||{};return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})();G["pages/source/index"]=(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U,A)=>{if(typeof R.setEventListenerWrapper==='function')R.setEventListenerWrapper(Q.C);var L=R.c,M=R.m,O=R.r,K=U===true,c,e=(C,T)=>{C?T("正在加载消息…"):T()},g=(C,T)=>{C||K||U.error?T(Y(D.error)):T()},h=(C,T)=>{C?T("重试"):T()},f=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"state-title")},g);E("button",{},(N,C)=>{if(C)L(N,"link-button state-action");if(C)O(N,"bindtap","load")},h)},i=(C,T)=>{C||K||!!Z(U.entry,"category")||undefined?T(Y(X(D.entry).category||"参考消息")):T()},j=(C,T)=>{C||K||Z(U.entry,"title")?T(Y(X(D.entry).title)):T()},k,m=(C,T)=>{C||K||Z(U.entry,"byline")?T(Y(X(D.entry).byline)):T()},l=(C,T,E)=>{if(k===1){E("view",{},(N,C)=>{if(C)L(N,"article-byline")},m)}},n,p=(C,T)=>{C||K||Z(U.entry,"summary")?T(Y(X(D.entry).summary)):T()},o=(C,T,E)=>{if(n===1){E("view",{},(N,C)=>{if(C)L(N,"article-intro")},p)}},q,t=(C,u,v,w,x,y,T,E)=>{var A0=(C,T)=>{C||K||Z(w,"label")?T(Y(X(u).label)):T()},B0=(C,T)=>{C||K||Z(w,"value")?T(Y(X(u).value)):T()},z=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"fact-label")},A0);E("text",{},(N,C)=>{if(C)L(N,"fact-value")},B0)};E("view",{},(N,C)=>{if(C)L(N,"fact")},z);x=undefined;w=undefined},s=(C,T,E,B,F)=>{F(X(D.entry).facts,"label",C||K?undefined:Z(U.entry,"facts"),[0,"entry","facts"],t)},r=(C,T,E)=>{if(q===1){E("view",{},(N,C)=>{if(C)L(N,"facts")},s)}},u,x=(C,T)=>{C?T("复制原文链接"):T()},w=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"link-button article-copy");if(C)O(N,"bindtap","copySource")},x)},v=(C,T,E)=>{if(u===1){E("view",{},(N,C)=>{if(C)L(N,"article-actions")},w)}},d=(C,T,E,B)=>{if(c===1){E("view",{},(N,C)=>{if(C)L(N,"state")},e)}else if(c===2){E("view",{},(N,C)=>{if(C)L(N,"state")},f)}else if(c===3){E("view",{},(N,C)=>{if(C)L(N,"overline")},i);E("view",{},(N,C)=>{if(C)L(N,"title article-title")},j);k=X(D.entry).byline?1:0;B(k,l);n=X(D.entry).summary?1:0;B(n,o);q=X(X(D.entry).facts).length?1:0;B(q,r);u=X(D.entry).url?1:0;B(u,v)}},b=(C,T,E,B)=>{c=D.loading?1:D.error?2:D.entry?3:0;B(c,d)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"screen article")},b);C=!1;U=Object.create(null);K=!1};A=A||{};return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})();return G})();
const factories = {
"services/config": function(module) {
module.exports = serviceConfig
},
"pages/brief/index": function(module) {
const api = load("services/api")
const { nextReleaseAt, publishedAt, reportDateAt, formatReportDate, formatBeijing } = load("utils/time")
const { formatNumber, changeView, stockView, sourceView, detailUrl, sourceUrl } = load("utils/presentation")
const { focusView } = load("utils/brief-focus")

function marketView(overview) {
  if (!overview) return null
  const indices = (overview.indices || []).filter(index =>
    Number.isFinite(index.close) && Number.isFinite(index.changePct)
  ).map(index => ({
    ...index,
    closeText: formatNumber(index.close),
    ...changeView(index.changePct)
  }))
  const news = (overview.news || []).map(item => {
    const impact = item.impact || {}
    const target = typeof impact.target === 'string' ? impact.target.trim() : ''
    const positive = impact.direction === 'positive'
    const negative = impact.direction === 'negative'
    return {
      ...sourceView(item),
      impactText: target && (positive || negative) ? target + (positive ? '利好' : '利空') : '',
      impactColor: positive ? 'up' : 'down'
    }
  })
  if (!indices.length && !news.length) return null
  return {
    indices, news,
    closeLabel: overview.closeDate ? formatReportDate(overview.closeDate).split(' · ')[0] + ' · 昨收' : '昨收'
  }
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
    updateText: ''
  },

  onShow() {
    this.refresh()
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
      if (!profile) {
        wx.redirectTo({ url: '/pages/picker/index' })
        return
      }
      const latest = await api.getLatestBrief()
      if (this.inFlight !== request) return
      const report = latest ? { ...latest, stocks: latest.stocks.map(stockView) } : null
      const market = marketView(report && report.marketOverview)
      const sameEdition = report && this.data.report && report.id === this.data.report.id
      const hasStocks = Boolean(profile.stockIds && profile.stockIds.length)
      const hasSectors = Boolean(profile.sectorIds && profile.sectorIds.length)
      const startWithSectors = !this.profileLoaded && !this.tabSelected && !hasStocks && hasSectors
      this.profileLoaded = true
      this.setData({
        loading: false,
        error: '',
        report,
        hasStocks,
        hasSectors,
        tab: startWithSectors ? 'sectors' : this.data.tab,
        focus: focusView(report, market),
        market,
        showAllMarketNews: Boolean(sameEdition && this.data.showAllMarketNews),
        dateText: report ? formatReportDate(report.sourceDate || report.date) : '',
        updateText: report ? formatBeijing(report.publishedAt).slice(-5) : ''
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
    const waiting = !this.data.report || this.data.report.date < currentDate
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
    wx.navigateTo({ url: detailUrl(kind, this.data.report.id, id) })
  },

  openFocusLink(event) {
    const { kind, id } = event.currentTarget.dataset
    if (!kind || !id || !this.data.report) return
    const reportId = this.data.report.id
    const url = kind === 'market' ? sourceUrl('market', reportId, id) : detailUrl(kind, reportId, id)
    wx.navigateTo({ url })
  },

  openMarketNews(event) {
    const { sourceId } = event.currentTarget.dataset
    if (!sourceId || !this.data.report) return
    wx.navigateTo({ url: sourceUrl('market', this.data.report.id, sourceId) })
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

function isTradingDate(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  const day = new Date(date + 'T00:00:00Z')
  const weekday = day.getUTCDay()
  return weekday >= 1 && weekday <= 5 && dateKey(day.getTime()) === date &&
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
  const date = new Date(key + 'T00:00:00Z')
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return (date.getUTCMonth() + 1) + '月' + date.getUTCDate() + '日 · ' + weekdays[date.getUTCDay()]
}

module.exports = { isTradingDate, reportDateAt, publishedAt, briefNewsWindow, nextReleaseAt, formatBeijing, formatReportDate }

},
"utils/presentation": function(module) {
const { formatBeijing } = load("utils/time")

const watch = { label: '观察', color: 'neutral' }
const noNews = { label: '--', color: 'neutral' }
const outlooks = {
  up: { label: '利好', color: 'up' },
  down: { label: '利空', color: 'down' },
  watch,
  neutral: watch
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
  const outlook = marketOnly ? noNews : (outlooks[item.outlook] || (item.updateKind === 'news' ? watch : noNews))
  return {
    ...item,
    ...changeView(item.previousChangePct),
    hasNews: item.updateKind ? item.updateKind === 'news' : Boolean(item.outlook || (item.sources && item.sources.length)),
    closeText: Number.isFinite(item.previousClose) ? '¥' + formatNumber(item.previousClose) : '—',
    outlookLabel: outlook.label,
    outlookColor: outlook.color
  }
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

module.exports = { formatNumber, changeView, stockView, sourceView, detailUrl, sourceUrl }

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
    if (!part || typeof part.text !== 'string' || !part.text.length) return null
    const text = part.text.replace(/\s+/g, ' ')
    const { kind, id } = part
    if (kind || id) {
      const ids = targets.get(kind)
      if (!id || !ids || !ids.has(id)) return null
    }
    clean.push(kind ? { text, kind, id } : { text })
  }
  return boundedText(clean.map(part => part.text).join('')) ? clean : null
}

function marketParts(market) {
  if (!market) return null
  const first = market.news.find(item => typeof item.title === 'string' && boundedText(item.title))
  if (first) {
    const text = first.title.trim()
    return [first.id ? { text, kind: 'market', id: first.id } : { text }]
  }
  if (!market.indices.length) return null

  const up = market.indices.filter(item => item.changePct > 0).length
  const down = market.indices.filter(item => item.changePct < 0).length
  const flat = market.indices.length - up - down
  const moves = [up && `${up} 个指数上涨`, down && `${down} 个指数下跌`, flat && `${flat} 个指数持平`]
  return [{ text: `上一交易日，${moves.filter(Boolean).join('、')}。` }]
}

function focusView(report, market) {
  if (!report) return null
  const parts = personalizedParts(report, market) || marketParts(market)
  return parts && parts.map((part, key) => ({ ...part, key }))
}

module.exports = { FOCUS_CHAR_LIMIT, focusView }

},
"pages/picker/index": function(module) {
const api = load("services/api")
const PAGE_SIZE = 50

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
      this.selected = {
        stocks: new Set(profile ? profile.stockIds : []),
        sectors: new Set(profile ? profile.sectorIds : [])
      }
      this.catalog = {
        stocks: followedFirst(catalog.stocks, this.selected.stocks),
        sectors: followedFirst(catalog.sectors, this.selected.sectors)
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
    this.results = query ? catalog.filter(item =>
      item.name.toLowerCase().includes(query) ||
      (item.code && item.code.toLowerCase().includes(query)) ||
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
const { formatReportDate, formatBeijing } = load("utils/time")
const { stockView, sourceView, detailUrl, sourceUrl } = load("utils/presentation")

function sourceGroup(title, rows) {
  return { title, rows: (rows || []).map(row => ({ ...row, source: sourceView(row.source) })) }
}

function stockSources(sources) {
  return (sources || []).map(source => ({ id: source.id, title: source.title, source }))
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
    this.load()
  },

  async load() {
    if (!this.params) return
    this.setData({ loading: true, error: '' })
    const { kind, reportId, id } = this.params
    try {
      const report = await api.getBrief(reportId)
      const items = report && (kind === 'stock' ? report.stocks : report.sectors)
      const entry = items && items.find(item => item.id === id)
      if (!entry) {
        this.setData({ loading: false, item: null })
        return
      }
      const snapshot = entry.marketSnapshot
      const firstStory = (entry.news || [])[0]
      const item = kind === 'stock'
        ? {
            ...stockView(entry),
            sourceGroups: [
              sourceGroup('本期消息', stockSources(entry.updateKind === 'event' ? [] : entry.sources)),
              sourceGroup('往期披露', stockSources(entry.backgroundSources))
            ]
          }
        : {
            ...entry,
            hasNews: Boolean(firstStory),
            showLead: Boolean(entry.explanation || (firstStory && entry.summary && entry.summary !== firstStory.title)),
            marketSnapshot: snapshot && { ...snapshot, stocks: snapshot.stocks.map(stockView) },
            sourceGroups: [
              sourceGroup('重点新闻', entry.news),
              sourceGroup('往期披露', entry.backgroundNews)
            ],
            relatedStocks: (entry.relatedStocks || []).filter(stock => report.stocks.some(row => row.id === stock.id))
          }
      this.setData({
        loading: false,
        item,
        dateText: formatReportDate(report.sourceDate || report.date),
        updateText: formatBeijing(report.publishedAt).slice(-5)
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
const { sourceView } = load("utils/presentation")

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
      const report = await api.getBrief(reportId)
      if (!report) throw new Error('这条消息暂不可见。')
      const list = kind === 'stock' ? report.stocks : report.sectors
      const item = list.find(row => row.id === id)
      const news = item && kind === 'sector' && (item.news || [])
        .concat(item.events || [], item.backgroundNews || [])
        .find(row => row.source && row.source.id === sourceId)
      const marketNews = report.marketOverview && report.marketOverview.news
      const source = kind === 'market'
        ? (marketNews || []).find(row => row.id === sourceId)
        : kind === 'stock'
        ? item && (item.sources || []).concat(item.eventSources || [], item.backgroundSources || []).find(row => row.id === sourceId)
        : news && news.source
      if (!source) throw new Error('这条消息暂不可见。')
      const entry = sourceView({ ...source, summary: source.summary || (news && news.summary) || '' })
      this.setData({ entry, loading: false })
    } catch (error) {
      this.setData({ loading: false, error: error.message || '消息加载失败，请重试。' })
    }
  },

  copySource() {
    const url = this.data.entry && this.data.entry.url
    if (typeof url === 'string' && /^https:\/\/[^\s]+$/i.test(url)) {
      wx.setClipboardData({ data: url, success: () => wx.showToast({ title: '已复制原文链接', icon: 'none' }) })
    }
  }
})

}
};