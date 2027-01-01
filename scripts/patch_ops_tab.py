import io, sys
p = 'sketo/system.html'
s = io.open(p, encoding='utf-8').read()
if 'id="opsTab"' in s:
    print('already patched')
    sys.exit(0)
add = """<script>/* لينك الكاشير والورديات والحجز */
(function(){try{
  var t=document.querySelector('.tabs'); if(!t||document.getElementById('opsTab')) return;
  var a=document.createElement('a'); a.id='opsTab'; a.className='tab'; a.textContent='كاشير \\u00b7 ورديات \\u00b7 حجز';
  var s=(typeof slug!=='undefined'&&slug)?slug:'', k=(typeof key!=='undefined'&&key)?key:'';
  a.href='../ops.html?slug='+encodeURIComponent(s)+'&k='+encodeURIComponent(k);
  t.appendChild(a);
}catch(e){}})();
</script>
</body>"""
i = s.rfind('</body>')
if i < 0:
    print('no body'); sys.exit(1)
s = s[:i] + add + s[i+len('</body>'):]
io.open(p, 'w', encoding='utf-8').write(s)
print('patched, new length', len(s))
