/* Capa mínima que da a cada página el modelo de componente original
   (state, setState, renderVals, componentDidMount) sobre Vue 3. */
(function () {
  var tickRef = null;
  window.DCLogic = class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(p, cb) {
      if (typeof p === 'function') { p = p(this.state, this.props); }
      if (p) { Object.assign(this.state, p); }
      if (this.__tick) { this.__tick.value++; }
      if (cb) { Vue.nextTick(cb); }
    }
    forceUpdate(cb) { if (this.__tick) { this.__tick.value++; } if (cb) { Vue.nextTick(cb); } }
  };
  window.DC = {
    mount: function (Component, el, tplSel) {
      var inst = new Component({});
      var tick = Vue.ref(0);
      inst.__tick = tick;
      var app = Vue.createApp({
        template: document.querySelector(tplSel).innerHTML,
        setup: function () {
          var R = Vue.computed(function () { tick.value; return inst.renderVals(); });
          Vue.onMounted(function () { if (inst.componentDidMount) { inst.componentDidMount(); } });
          Vue.onBeforeUnmount(function () { if (inst.componentWillUnmount) { inst.componentWillUnmount(); } });
          return { R: R };
        }
      });
      app.config.compilerOptions.whitespace = 'preserve';
      app.mount(el);
      document.querySelector(el).removeAttribute('v-cloak');
      return inst;
    }
  };
})();
