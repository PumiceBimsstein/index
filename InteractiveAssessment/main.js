(function(scope){
'use strict';

function F(arity, fun, wrapper) {
  wrapper.a = arity;
  wrapper.f = fun;
  return wrapper;
}

function F2(fun) {
  return F(2, fun, function(a) { return function(b) { return fun(a,b); }; })
}
function F3(fun) {
  return F(3, fun, function(a) {
    return function(b) { return function(c) { return fun(a, b, c); }; };
  });
}
function F4(fun) {
  return F(4, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return fun(a, b, c, d); }; }; };
  });
}
function F5(fun) {
  return F(5, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return fun(a, b, c, d, e); }; }; }; };
  });
}
function F6(fun) {
  return F(6, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return fun(a, b, c, d, e, f); }; }; }; }; };
  });
}
function F7(fun) {
  return F(7, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return fun(a, b, c, d, e, f, g); }; }; }; }; }; };
  });
}
function F8(fun) {
  return F(8, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) {
    return fun(a, b, c, d, e, f, g, h); }; }; }; }; }; }; };
  });
}
function F9(fun) {
  return F(9, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) { return function(i) {
    return fun(a, b, c, d, e, f, g, h, i); }; }; }; }; }; }; }; };
  });
}

function A2(fun, a, b) {
  return fun.a === 2 ? fun.f(a, b) : fun(a)(b);
}
function A3(fun, a, b, c) {
  return fun.a === 3 ? fun.f(a, b, c) : fun(a)(b)(c);
}
function A4(fun, a, b, c, d) {
  return fun.a === 4 ? fun.f(a, b, c, d) : fun(a)(b)(c)(d);
}
function A5(fun, a, b, c, d, e) {
  return fun.a === 5 ? fun.f(a, b, c, d, e) : fun(a)(b)(c)(d)(e);
}
function A6(fun, a, b, c, d, e, f) {
  return fun.a === 6 ? fun.f(a, b, c, d, e, f) : fun(a)(b)(c)(d)(e)(f);
}
function A7(fun, a, b, c, d, e, f, g) {
  return fun.a === 7 ? fun.f(a, b, c, d, e, f, g) : fun(a)(b)(c)(d)(e)(f)(g);
}
function A8(fun, a, b, c, d, e, f, g, h) {
  return fun.a === 8 ? fun.f(a, b, c, d, e, f, g, h) : fun(a)(b)(c)(d)(e)(f)(g)(h);
}
function A9(fun, a, b, c, d, e, f, g, h, i) {
  return fun.a === 9 ? fun.f(a, b, c, d, e, f, g, h, i) : fun(a)(b)(c)(d)(e)(f)(g)(h)(i);
}




var _JsArray_empty = [];

function _JsArray_singleton(value)
{
    return [value];
}

function _JsArray_length(array)
{
    return array.length;
}

var _JsArray_initialize = F3(function(size, offset, func)
{
    var result = new Array(size);

    for (var i = 0; i < size; i++)
    {
        result[i] = func(offset + i);
    }

    return result;
});

var _JsArray_initializeFromList = F2(function (max, ls)
{
    var result = new Array(max);

    for (var i = 0; i < max && ls.b; i++)
    {
        result[i] = ls.a;
        ls = ls.b;
    }

    result.length = i;
    return _Utils_Tuple2(result, ls);
});

var _JsArray_unsafeGet = F2(function(index, array)
{
    return array[index];
});

var _JsArray_unsafeSet = F3(function(index, value, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[index] = value;
    return result;
});

var _JsArray_push = F2(function(value, array)
{
    var length = array.length;
    var result = new Array(length + 1);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[length] = value;
    return result;
});

var _JsArray_foldl = F3(function(func, acc, array)
{
    var length = array.length;

    for (var i = 0; i < length; i++)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_foldr = F3(function(func, acc, array)
{
    for (var i = array.length - 1; i >= 0; i--)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_map = F2(function(func, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = func(array[i]);
    }

    return result;
});

var _JsArray_indexedMap = F3(function(func, offset, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = A2(func, offset + i, array[i]);
    }

    return result;
});

var _JsArray_slice = F3(function(from, to, array)
{
    return array.slice(from, to);
});

var _JsArray_appendN = F3(function(n, dest, source)
{
    var destLen = dest.length;
    var itemsToCopy = n - destLen;

    if (itemsToCopy > source.length)
    {
        itemsToCopy = source.length;
    }

    var size = destLen + itemsToCopy;
    var result = new Array(size);

    for (var i = 0; i < destLen; i++)
    {
        result[i] = dest[i];
    }

    for (var i = 0; i < itemsToCopy; i++)
    {
        result[i + destLen] = source[i];
    }

    return result;
});



// LOG

var _Debug_log = F2(function(tag, value)
{
	return value;
});

var _Debug_log_UNUSED = F2(function(tag, value)
{
	console.log(tag + ': ' + _Debug_toString(value));
	return value;
});


// TODOS

function _Debug_todo(moduleName, region)
{
	return function(message) {
		_Debug_crash(8, moduleName, region, message);
	};
}

function _Debug_todoCase(moduleName, region, value)
{
	return function(message) {
		_Debug_crash(9, moduleName, region, value, message);
	};
}


// TO STRING

function _Debug_toString(value)
{
	return '<internals>';
}

function _Debug_toString_UNUSED(value)
{
	return _Debug_toAnsiString(false, value);
}

function _Debug_toAnsiString(ansi, value)
{
	if (typeof value === 'function')
	{
		return _Debug_internalColor(ansi, '<function>');
	}

	if (typeof value === 'boolean')
	{
		return _Debug_ctorColor(ansi, value ? 'True' : 'False');
	}

	if (typeof value === 'number')
	{
		return _Debug_numberColor(ansi, value + '');
	}

	if (value instanceof String)
	{
		return _Debug_charColor(ansi, "'" + _Debug_addSlashes(value, true) + "'");
	}

	if (typeof value === 'string')
	{
		return _Debug_stringColor(ansi, '"' + _Debug_addSlashes(value, false) + '"');
	}

	if (typeof value === 'object' && '$' in value)
	{
		var tag = value.$;

		if (typeof tag === 'number')
		{
			return _Debug_internalColor(ansi, '<internals>');
		}

		if (tag[0] === '#')
		{
			var output = [];
			for (var k in value)
			{
				if (k === '$') continue;
				output.push(_Debug_toAnsiString(ansi, value[k]));
			}
			return '(' + output.join(',') + ')';
		}

		if (tag === 'Set_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Set')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Set$toList(value));
		}

		if (tag === 'RBNode_elm_builtin' || tag === 'RBEmpty_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Dict')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Dict$toList(value));
		}

		if (tag === 'Array_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Array')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Array$toList(value));
		}

		if (tag === '::' || tag === '[]')
		{
			var output = '[';

			value.b && (output += _Debug_toAnsiString(ansi, value.a), value = value.b)

			for (; value.b; value = value.b) // WHILE_CONS
			{
				output += ',' + _Debug_toAnsiString(ansi, value.a);
			}
			return output + ']';
		}

		var output = '';
		for (var i in value)
		{
			if (i === '$') continue;
			var str = _Debug_toAnsiString(ansi, value[i]);
			var c0 = str[0];
			var parenless = c0 === '{' || c0 === '(' || c0 === '[' || c0 === '<' || c0 === '"' || str.indexOf(' ') < 0;
			output += ' ' + (parenless ? str : '(' + str + ')');
		}
		return _Debug_ctorColor(ansi, tag) + output;
	}

	if (typeof DataView === 'function' && value instanceof DataView)
	{
		return _Debug_stringColor(ansi, '<' + value.byteLength + ' bytes>');
	}

	if (typeof File !== 'undefined' && value instanceof File)
	{
		return _Debug_internalColor(ansi, '<' + value.name + '>');
	}

	if (typeof value === 'object')
	{
		var output = [];
		for (var key in value)
		{
			var field = key[0] === '_' ? key.slice(1) : key;
			output.push(_Debug_fadeColor(ansi, field) + ' = ' + _Debug_toAnsiString(ansi, value[key]));
		}
		if (output.length === 0)
		{
			return '{}';
		}
		return '{ ' + output.join(', ') + ' }';
	}

	return _Debug_internalColor(ansi, '<internals>');
}

function _Debug_addSlashes(str, isChar)
{
	var s = str
		.replace(/\\/g, '\\\\')
		.replace(/\n/g, '\\n')
		.replace(/\t/g, '\\t')
		.replace(/\r/g, '\\r')
		.replace(/\v/g, '\\v')
		.replace(/\0/g, '\\0');

	if (isChar)
	{
		return s.replace(/\'/g, '\\\'');
	}
	else
	{
		return s.replace(/\"/g, '\\"');
	}
}

function _Debug_ctorColor(ansi, string)
{
	return ansi ? '\x1b[96m' + string + '\x1b[0m' : string;
}

function _Debug_numberColor(ansi, string)
{
	return ansi ? '\x1b[95m' + string + '\x1b[0m' : string;
}

function _Debug_stringColor(ansi, string)
{
	return ansi ? '\x1b[93m' + string + '\x1b[0m' : string;
}

function _Debug_charColor(ansi, string)
{
	return ansi ? '\x1b[92m' + string + '\x1b[0m' : string;
}

function _Debug_fadeColor(ansi, string)
{
	return ansi ? '\x1b[37m' + string + '\x1b[0m' : string;
}

function _Debug_internalColor(ansi, string)
{
	return ansi ? '\x1b[36m' + string + '\x1b[0m' : string;
}

function _Debug_toHexDigit(n)
{
	return String.fromCharCode(n < 10 ? 48 + n : 55 + n);
}


// CRASH


function _Debug_crash(identifier)
{
	throw new Error('https://github.com/elm/core/blob/1.0.0/hints/' + identifier + '.md');
}


function _Debug_crash_UNUSED(identifier, fact1, fact2, fact3, fact4)
{
	switch(identifier)
	{
		case 0:
			throw new Error('What node should I take over? In JavaScript I need something like:\n\n    Elm.Main.init({\n        node: document.getElementById("elm-node")\n    })\n\nYou need to do this with any Browser.sandbox or Browser.element program.');

		case 1:
			throw new Error('Browser.application programs cannot handle URLs like this:\n\n    ' + document.location.href + '\n\nWhat is the root? The root of your file system? Try looking at this program with `elm reactor` or some other server.');

		case 2:
			var jsonErrorString = fact1;
			throw new Error('Problem with the flags given to your Elm program on initialization.\n\n' + jsonErrorString);

		case 3:
			var portName = fact1;
			throw new Error('There can only be one port named `' + portName + '`, but your program has multiple.');

		case 4:
			var portName = fact1;
			var problem = fact2;
			throw new Error('Trying to send an unexpected type of value through port `' + portName + '`:\n' + problem);

		case 5:
			throw new Error('Trying to use `(==)` on functions.\nThere is no way to know if functions are "the same" in the Elm sense.\nRead more about this at https://package.elm-lang.org/packages/elm/core/latest/Basics#== which describes why it is this way and what the better version will look like.');

		case 6:
			var moduleName = fact1;
			throw new Error('Your page is loading multiple Elm scripts with a module named ' + moduleName + '. Maybe a duplicate script is getting loaded accidentally? If not, rename one of them so I know which is which!');

		case 8:
			var moduleName = fact1;
			var region = fact2;
			var message = fact3;
			throw new Error('TODO in module `' + moduleName + '` ' + _Debug_regionToString(region) + '\n\n' + message);

		case 9:
			var moduleName = fact1;
			var region = fact2;
			var value = fact3;
			var message = fact4;
			throw new Error(
				'TODO in module `' + moduleName + '` from the `case` expression '
				+ _Debug_regionToString(region) + '\n\nIt received the following value:\n\n    '
				+ _Debug_toString(value).replace('\n', '\n    ')
				+ '\n\nBut the branch that handles it says:\n\n    ' + message.replace('\n', '\n    ')
			);

		case 10:
			throw new Error('Bug in https://github.com/elm/virtual-dom/issues');

		case 11:
			throw new Error('Cannot perform mod 0. Division by zero error.');
	}
}

function _Debug_regionToString(region)
{
	if (region.ar.aa === region.aE.aa)
	{
		return 'on line ' + region.ar.aa;
	}
	return 'on lines ' + region.ar.aa + ' through ' + region.aE.aa;
}



// EQUALITY

function _Utils_eq(x, y)
{
	for (
		var pair, stack = [], isEqual = _Utils_eqHelp(x, y, 0, stack);
		isEqual && (pair = stack.pop());
		isEqual = _Utils_eqHelp(pair.a, pair.b, 0, stack)
		)
	{}

	return isEqual;
}

function _Utils_eqHelp(x, y, depth, stack)
{
	if (x === y)
	{
		return true;
	}

	if (typeof x !== 'object' || x === null || y === null)
	{
		typeof x === 'function' && _Debug_crash(5);
		return false;
	}

	if (depth > 100)
	{
		stack.push(_Utils_Tuple2(x,y));
		return true;
	}

	/**_UNUSED/
	if (x.$ === 'Set_elm_builtin')
	{
		x = $elm$core$Set$toList(x);
		y = $elm$core$Set$toList(y);
	}
	if (x.$ === 'RBNode_elm_builtin' || x.$ === 'RBEmpty_elm_builtin')
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	/**/
	if (x.$ < 0)
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	for (var key in x)
	{
		if (!_Utils_eqHelp(x[key], y[key], depth + 1, stack))
		{
			return false;
		}
	}
	return true;
}

var _Utils_equal = F2(_Utils_eq);
var _Utils_notEqual = F2(function(a, b) { return !_Utils_eq(a,b); });



// COMPARISONS

// Code in Generate/JavaScript.hs, Basics.js, and List.js depends on
// the particular integer values assigned to LT, EQ, and GT.

function _Utils_cmp(x, y, ord)
{
	if (typeof x !== 'object')
	{
		return x === y ? /*EQ*/ 0 : x < y ? /*LT*/ -1 : /*GT*/ 1;
	}

	/**_UNUSED/
	if (x instanceof String)
	{
		var a = x.valueOf();
		var b = y.valueOf();
		return a === b ? 0 : a < b ? -1 : 1;
	}
	//*/

	/**/
	if (typeof x.$ === 'undefined')
	//*/
	/**_UNUSED/
	if (x.$[0] === '#')
	//*/
	{
		return (ord = _Utils_cmp(x.a, y.a))
			? ord
			: (ord = _Utils_cmp(x.b, y.b))
				? ord
				: _Utils_cmp(x.c, y.c);
	}

	// traverse conses until end of a list or a mismatch
	for (; x.b && y.b && !(ord = _Utils_cmp(x.a, y.a)); x = x.b, y = y.b) {} // WHILE_CONSES
	return ord || (x.b ? /*GT*/ 1 : y.b ? /*LT*/ -1 : /*EQ*/ 0);
}

var _Utils_lt = F2(function(a, b) { return _Utils_cmp(a, b) < 0; });
var _Utils_le = F2(function(a, b) { return _Utils_cmp(a, b) < 1; });
var _Utils_gt = F2(function(a, b) { return _Utils_cmp(a, b) > 0; });
var _Utils_ge = F2(function(a, b) { return _Utils_cmp(a, b) >= 0; });

var _Utils_compare = F2(function(x, y)
{
	var n = _Utils_cmp(x, y);
	return n < 0 ? $elm$core$Basics$LT : n ? $elm$core$Basics$GT : $elm$core$Basics$EQ;
});


// COMMON VALUES

var _Utils_Tuple0 = 0;
var _Utils_Tuple0_UNUSED = { $: '#0' };

function _Utils_Tuple2(a, b) { return { a: a, b: b }; }
function _Utils_Tuple2_UNUSED(a, b) { return { $: '#2', a: a, b: b }; }

function _Utils_Tuple3(a, b, c) { return { a: a, b: b, c: c }; }
function _Utils_Tuple3_UNUSED(a, b, c) { return { $: '#3', a: a, b: b, c: c }; }

function _Utils_chr(c) { return c; }
function _Utils_chr_UNUSED(c) { return new String(c); }


// RECORDS

function _Utils_update(oldRecord, updatedFields)
{
	var newRecord = {};

	for (var key in oldRecord)
	{
		newRecord[key] = oldRecord[key];
	}

	for (var key in updatedFields)
	{
		newRecord[key] = updatedFields[key];
	}

	return newRecord;
}


// APPEND

var _Utils_append = F2(_Utils_ap);

function _Utils_ap(xs, ys)
{
	// append Strings
	if (typeof xs === 'string')
	{
		return xs + ys;
	}

	// append Lists
	if (!xs.b)
	{
		return ys;
	}
	var root = _List_Cons(xs.a, ys);
	xs = xs.b
	for (var curr = root; xs.b; xs = xs.b) // WHILE_CONS
	{
		curr = curr.b = _List_Cons(xs.a, ys);
	}
	return root;
}



var _List_Nil = { $: 0 };
var _List_Nil_UNUSED = { $: '[]' };

function _List_Cons(hd, tl) { return { $: 1, a: hd, b: tl }; }
function _List_Cons_UNUSED(hd, tl) { return { $: '::', a: hd, b: tl }; }


var _List_cons = F2(_List_Cons);

function _List_fromArray(arr)
{
	var out = _List_Nil;
	for (var i = arr.length; i--; )
	{
		out = _List_Cons(arr[i], out);
	}
	return out;
}

function _List_toArray(xs)
{
	for (var out = []; xs.b; xs = xs.b) // WHILE_CONS
	{
		out.push(xs.a);
	}
	return out;
}

var _List_map2 = F3(function(f, xs, ys)
{
	for (var arr = []; xs.b && ys.b; xs = xs.b, ys = ys.b) // WHILE_CONSES
	{
		arr.push(A2(f, xs.a, ys.a));
	}
	return _List_fromArray(arr);
});

var _List_map3 = F4(function(f, xs, ys, zs)
{
	for (var arr = []; xs.b && ys.b && zs.b; xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A3(f, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map4 = F5(function(f, ws, xs, ys, zs)
{
	for (var arr = []; ws.b && xs.b && ys.b && zs.b; ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A4(f, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_sortBy = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		return _Utils_cmp(f(a), f(b));
	}));
});

var _List_sortWith = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		var ord = A2(f, a, b);
		return ord === $elm$core$Basics$EQ ? 0 : ord === $elm$core$Basics$LT ? -1 : 1;
	}));
});



// TASKS

function _Scheduler_succeed(value)
{
	return {
		$: 0,
		a: value
	};
}

function _Scheduler_fail(error)
{
	return {
		$: 1,
		a: error
	};
}

function _Scheduler_binding(callback)
{
	return {
		$: 2,
		b: callback,
		c: null
	};
}

var _Scheduler_andThen = F2(function(callback, task)
{
	return {
		$: 3,
		b: callback,
		d: task
	};
});

var _Scheduler_onError = F2(function(callback, task)
{
	return {
		$: 4,
		b: callback,
		d: task
	};
});

function _Scheduler_receive(callback)
{
	return {
		$: 5,
		b: callback
	};
}


// PROCESSES

var _Scheduler_guid = 0;

function _Scheduler_rawSpawn(task)
{
	var proc = {
		$: 0,
		e: _Scheduler_guid++,
		f: task,
		g: null,
		h: []
	};

	_Scheduler_enqueue(proc);

	return proc;
}

function _Scheduler_spawn(task)
{
	return _Scheduler_binding(function(callback) {
		callback(_Scheduler_succeed(_Scheduler_rawSpawn(task)));
	});
}

function _Scheduler_rawSend(proc, msg)
{
	proc.h.push(msg);
	_Scheduler_enqueue(proc);
}

var _Scheduler_send = F2(function(proc, msg)
{
	return _Scheduler_binding(function(callback) {
		_Scheduler_rawSend(proc, msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});

function _Scheduler_kill(proc)
{
	return _Scheduler_binding(function(callback) {
		var task = proc.f;
		if (task.$ === 2 && task.c)
		{
			task.c();
		}

		proc.f = null;

		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
}


/* STEP PROCESSES

type alias Process =
  { $ : tag
  , id : unique_id
  , root : Task
  , stack : null | { $: SUCCEED | FAIL, a: callback, b: stack }
  , mailbox : [msg]
  }

*/


var _Scheduler_working = false;
var _Scheduler_queue = [];


function _Scheduler_enqueue(proc)
{
	_Scheduler_queue.push(proc);
	if (_Scheduler_working)
	{
		return;
	}
	_Scheduler_working = true;
	while (proc = _Scheduler_queue.shift())
	{
		_Scheduler_step(proc);
	}
	_Scheduler_working = false;
}


function _Scheduler_step(proc)
{
	while (proc.f)
	{
		var rootTag = proc.f.$;
		if (rootTag === 0 || rootTag === 1)
		{
			while (proc.g && proc.g.$ !== rootTag)
			{
				proc.g = proc.g.i;
			}
			if (!proc.g)
			{
				return;
			}
			proc.f = proc.g.b(proc.f.a);
			proc.g = proc.g.i;
		}
		else if (rootTag === 2)
		{
			proc.f.c = proc.f.b(function(newRoot) {
				proc.f = newRoot;
				_Scheduler_enqueue(proc);
			});
			return;
		}
		else if (rootTag === 5)
		{
			if (proc.h.length === 0)
			{
				return;
			}
			proc.f = proc.f.b(proc.h.shift());
		}
		else // if (rootTag === 3 || rootTag === 4)
		{
			proc.g = {
				$: rootTag === 3 ? 0 : 1,
				b: proc.f.b,
				i: proc.g
			};
			proc.f = proc.f.d;
		}
	}
}



function _Time_now(millisToPosix)
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(millisToPosix(Date.now())));
	});
}

var _Time_setInterval = F2(function(interval, task)
{
	return _Scheduler_binding(function(callback)
	{
		var id = setInterval(function() { _Scheduler_rawSpawn(task); }, interval);
		return function() { clearInterval(id); };
	});
});

function _Time_here()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(
			A2($elm$time$Time$customZone, -(new Date().getTimezoneOffset()), _List_Nil)
		));
	});
}


function _Time_getZoneName()
{
	return _Scheduler_binding(function(callback)
	{
		try
		{
			var name = $elm$time$Time$Name(Intl.DateTimeFormat().resolvedOptions().timeZone);
		}
		catch (e)
		{
			var name = $elm$time$Time$Offset(new Date().getTimezoneOffset());
		}
		callback(_Scheduler_succeed(name));
	});
}



// MATH

var _Basics_add = F2(function(a, b) { return a + b; });
var _Basics_sub = F2(function(a, b) { return a - b; });
var _Basics_mul = F2(function(a, b) { return a * b; });
var _Basics_fdiv = F2(function(a, b) { return a / b; });
var _Basics_idiv = F2(function(a, b) { return (a / b) | 0; });
var _Basics_pow = F2(Math.pow);

var _Basics_remainderBy = F2(function(b, a) { return a % b; });

// https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/divmodnote-letter.pdf
var _Basics_modBy = F2(function(modulus, x)
{
	var answer = x % modulus;
	return modulus === 0
		? _Debug_crash(11)
		:
	((answer > 0 && modulus < 0) || (answer < 0 && modulus > 0))
		? answer + modulus
		: answer;
});


// TRIGONOMETRY

var _Basics_pi = Math.PI;
var _Basics_e = Math.E;
var _Basics_cos = Math.cos;
var _Basics_sin = Math.sin;
var _Basics_tan = Math.tan;
var _Basics_acos = Math.acos;
var _Basics_asin = Math.asin;
var _Basics_atan = Math.atan;
var _Basics_atan2 = F2(Math.atan2);


// MORE MATH

function _Basics_toFloat(x) { return x; }
function _Basics_truncate(n) { return n | 0; }
function _Basics_isInfinite(n) { return n === Infinity || n === -Infinity; }

var _Basics_ceiling = Math.ceil;
var _Basics_floor = Math.floor;
var _Basics_round = Math.round;
var _Basics_sqrt = Math.sqrt;
var _Basics_log = Math.log;
var _Basics_isNaN = isNaN;


// BOOLEANS

function _Basics_not(bool) { return !bool; }
var _Basics_and = F2(function(a, b) { return a && b; });
var _Basics_or  = F2(function(a, b) { return a || b; });
var _Basics_xor = F2(function(a, b) { return a !== b; });



var _String_cons = F2(function(chr, str)
{
	return chr + str;
});

function _String_uncons(string)
{
	var word = string.charCodeAt(0);
	return !isNaN(word)
		? $elm$core$Maybe$Just(
			0xD800 <= word && word <= 0xDBFF
				? _Utils_Tuple2(_Utils_chr(string[0] + string[1]), string.slice(2))
				: _Utils_Tuple2(_Utils_chr(string[0]), string.slice(1))
		)
		: $elm$core$Maybe$Nothing;
}

var _String_append = F2(function(a, b)
{
	return a + b;
});

function _String_length(str)
{
	return str.length;
}

var _String_map = F2(function(func, string)
{
	var len = string.length;
	var array = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = string.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			array[i] = func(_Utils_chr(string[i] + string[i+1]));
			i += 2;
			continue;
		}
		array[i] = func(_Utils_chr(string[i]));
		i++;
	}
	return array.join('');
});

var _String_filter = F2(function(isGood, str)
{
	var arr = [];
	var len = str.length;
	var i = 0;
	while (i < len)
	{
		var char = str[i];
		var word = str.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += str[i];
			i++;
		}

		if (isGood(_Utils_chr(char)))
		{
			arr.push(char);
		}
	}
	return arr.join('');
});

function _String_reverse(str)
{
	var len = str.length;
	var arr = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = str.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			arr[len - i] = str[i + 1];
			i++;
			arr[len - i] = str[i - 1];
			i++;
		}
		else
		{
			arr[len - i] = str[i];
			i++;
		}
	}
	return arr.join('');
}

var _String_foldl = F3(function(func, state, string)
{
	var len = string.length;
	var i = 0;
	while (i < len)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += string[i];
			i++;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_foldr = F3(function(func, state, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_split = F2(function(sep, str)
{
	return str.split(sep);
});

var _String_join = F2(function(sep, strs)
{
	return strs.join(sep);
});

var _String_slice = F3(function(start, end, str) {
	return str.slice(start, end);
});

function _String_trim(str)
{
	return str.trim();
}

function _String_trimLeft(str)
{
	return str.replace(/^\s+/, '');
}

function _String_trimRight(str)
{
	return str.replace(/\s+$/, '');
}

function _String_words(str)
{
	return _List_fromArray(str.trim().split(/\s+/g));
}

function _String_lines(str)
{
	return _List_fromArray(str.split(/\r\n|\r|\n/g));
}

function _String_toUpper(str)
{
	return str.toUpperCase();
}

function _String_toLower(str)
{
	return str.toLowerCase();
}

var _String_any = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (isGood(_Utils_chr(char)))
		{
			return true;
		}
	}
	return false;
});

var _String_all = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (!isGood(_Utils_chr(char)))
		{
			return false;
		}
	}
	return true;
});

var _String_contains = F2(function(sub, str)
{
	return str.indexOf(sub) > -1;
});

var _String_startsWith = F2(function(sub, str)
{
	return str.indexOf(sub) === 0;
});

var _String_endsWith = F2(function(sub, str)
{
	return str.length >= sub.length &&
		str.lastIndexOf(sub) === str.length - sub.length;
});

var _String_indexes = F2(function(sub, str)
{
	var subLen = sub.length;

	if (subLen < 1)
	{
		return _List_Nil;
	}

	var i = 0;
	var is = [];

	while ((i = str.indexOf(sub, i)) > -1)
	{
		is.push(i);
		i = i + subLen;
	}

	return _List_fromArray(is);
});


// TO STRING

function _String_fromNumber(number)
{
	return number + '';
}


// INT CONVERSIONS

function _String_toInt(str)
{
	var total = 0;
	var code0 = str.charCodeAt(0);
	var start = code0 == 0x2B /* + */ || code0 == 0x2D /* - */ ? 1 : 0;

	for (var i = start; i < str.length; ++i)
	{
		var code = str.charCodeAt(i);
		if (code < 0x30 || 0x39 < code)
		{
			return $elm$core$Maybe$Nothing;
		}
		total = 10 * total + code - 0x30;
	}

	return i == start
		? $elm$core$Maybe$Nothing
		: $elm$core$Maybe$Just(code0 == 0x2D ? -total : total);
}


// FLOAT CONVERSIONS

function _String_toFloat(s)
{
	// check if it is a hex, octal, or binary number
	if (s.length === 0 || /[\sxbo]/.test(s))
	{
		return $elm$core$Maybe$Nothing;
	}
	var n = +s;
	// faster isNaN check
	return n === n ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
}

function _String_fromList(chars)
{
	return _List_toArray(chars).join('');
}




function _Char_toCode(char)
{
	var code = char.charCodeAt(0);
	if (0xD800 <= code && code <= 0xDBFF)
	{
		return (code - 0xD800) * 0x400 + char.charCodeAt(1) - 0xDC00 + 0x10000
	}
	return code;
}

function _Char_fromCode(code)
{
	return _Utils_chr(
		(code < 0 || 0x10FFFF < code)
			? '\uFFFD'
			:
		(code <= 0xFFFF)
			? String.fromCharCode(code)
			:
		(code -= 0x10000,
			String.fromCharCode(Math.floor(code / 0x400) + 0xD800, code % 0x400 + 0xDC00)
		)
	);
}

function _Char_toUpper(char)
{
	return _Utils_chr(char.toUpperCase());
}

function _Char_toLower(char)
{
	return _Utils_chr(char.toLowerCase());
}

function _Char_toLocaleUpper(char)
{
	return _Utils_chr(char.toLocaleUpperCase());
}

function _Char_toLocaleLower(char)
{
	return _Utils_chr(char.toLocaleLowerCase());
}



/**_UNUSED/
function _Json_errorToString(error)
{
	return $elm$json$Json$Decode$errorToString(error);
}
//*/


// CORE DECODERS

function _Json_succeed(msg)
{
	return {
		$: 0,
		a: msg
	};
}

function _Json_fail(msg)
{
	return {
		$: 1,
		a: msg
	};
}

function _Json_decodePrim(decoder)
{
	return { $: 2, b: decoder };
}

var _Json_decodeInt = _Json_decodePrim(function(value) {
	return (typeof value !== 'number')
		? _Json_expecting('an INT', value)
		:
	(-2147483647 < value && value < 2147483647 && (value | 0) === value)
		? $elm$core$Result$Ok(value)
		:
	(isFinite(value) && !(value % 1))
		? $elm$core$Result$Ok(value)
		: _Json_expecting('an INT', value);
});

var _Json_decodeBool = _Json_decodePrim(function(value) {
	return (typeof value === 'boolean')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a BOOL', value);
});

var _Json_decodeFloat = _Json_decodePrim(function(value) {
	return (typeof value === 'number')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a FLOAT', value);
});

var _Json_decodeValue = _Json_decodePrim(function(value) {
	return $elm$core$Result$Ok(_Json_wrap(value));
});

var _Json_decodeString = _Json_decodePrim(function(value) {
	return (typeof value === 'string')
		? $elm$core$Result$Ok(value)
		: (value instanceof String)
			? $elm$core$Result$Ok(value + '')
			: _Json_expecting('a STRING', value);
});

function _Json_decodeList(decoder) { return { $: 3, b: decoder }; }
function _Json_decodeArray(decoder) { return { $: 4, b: decoder }; }

function _Json_decodeNull(value) { return { $: 5, c: value }; }

var _Json_decodeField = F2(function(field, decoder)
{
	return {
		$: 6,
		d: field,
		b: decoder
	};
});

var _Json_decodeIndex = F2(function(index, decoder)
{
	return {
		$: 7,
		e: index,
		b: decoder
	};
});

function _Json_decodeKeyValuePairs(decoder)
{
	return {
		$: 8,
		b: decoder
	};
}

function _Json_mapMany(f, decoders)
{
	return {
		$: 9,
		f: f,
		g: decoders
	};
}

var _Json_andThen = F2(function(callback, decoder)
{
	return {
		$: 10,
		b: decoder,
		h: callback
	};
});

function _Json_oneOf(decoders)
{
	return {
		$: 11,
		g: decoders
	};
}


// DECODING OBJECTS

var _Json_map1 = F2(function(f, d1)
{
	return _Json_mapMany(f, [d1]);
});

var _Json_map2 = F3(function(f, d1, d2)
{
	return _Json_mapMany(f, [d1, d2]);
});

var _Json_map3 = F4(function(f, d1, d2, d3)
{
	return _Json_mapMany(f, [d1, d2, d3]);
});

var _Json_map4 = F5(function(f, d1, d2, d3, d4)
{
	return _Json_mapMany(f, [d1, d2, d3, d4]);
});

var _Json_map5 = F6(function(f, d1, d2, d3, d4, d5)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5]);
});

var _Json_map6 = F7(function(f, d1, d2, d3, d4, d5, d6)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6]);
});

var _Json_map7 = F8(function(f, d1, d2, d3, d4, d5, d6, d7)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7]);
});

var _Json_map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});


// DECODE

var _Json_runOnString = F2(function(decoder, string)
{
	try
	{
		var value = JSON.parse(string);
		return _Json_runHelp(decoder, value);
	}
	catch (e)
	{
		return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'This is not valid JSON! ' + e.message, _Json_wrap(string)));
	}
});

var _Json_run = F2(function(decoder, value)
{
	return _Json_runHelp(decoder, _Json_unwrap(value));
});

function _Json_runHelp(decoder, value)
{
	switch (decoder.$)
	{
		case 2:
			return decoder.b(value);

		case 5:
			return (value === null)
				? $elm$core$Result$Ok(decoder.c)
				: _Json_expecting('null', value);

		case 3:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('a LIST', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _List_fromArray);

		case 4:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _Json_toElmArray);

		case 6:
			var field = decoder.d;
			if (typeof value !== 'object' || value === null || !(field in value))
			{
				return _Json_expecting('an OBJECT with a field named `' + field + '`', value);
			}
			var result = _Json_runHelp(decoder.b, value[field]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, field, result.a));

		case 7:
			var index = decoder.e;
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			if (index >= value.length)
			{
				return _Json_expecting('a LONGER array. Need index ' + index + ' but only see ' + value.length + ' entries', value);
			}
			var result = _Json_runHelp(decoder.b, value[index]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, index, result.a));

		case 8:
			if (typeof value !== 'object' || value === null || _Json_isArray(value))
			{
				return _Json_expecting('an OBJECT', value);
			}

			var keyValuePairs = _List_Nil;
			// TODO test perf of Object.keys and switch when support is good enough
			for (var key in value)
			{
				if (Object.prototype.hasOwnProperty.call(value, key))
				{
					var result = _Json_runHelp(decoder.b, value[key]);
					if (!$elm$core$Result$isOk(result))
					{
						return $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, key, result.a));
					}
					keyValuePairs = _List_Cons(_Utils_Tuple2(key, result.a), keyValuePairs);
				}
			}
			return $elm$core$Result$Ok($elm$core$List$reverse(keyValuePairs));

		case 9:
			var answer = decoder.f;
			var decoders = decoder.g;
			for (var i = 0; i < decoders.length; i++)
			{
				var result = _Json_runHelp(decoders[i], value);
				if (!$elm$core$Result$isOk(result))
				{
					return result;
				}
				answer = answer(result.a);
			}
			return $elm$core$Result$Ok(answer);

		case 10:
			var result = _Json_runHelp(decoder.b, value);
			return (!$elm$core$Result$isOk(result))
				? result
				: _Json_runHelp(decoder.h(result.a), value);

		case 11:
			var errors = _List_Nil;
			for (var temp = decoder.g; temp.b; temp = temp.b) // WHILE_CONS
			{
				var result = _Json_runHelp(temp.a, value);
				if ($elm$core$Result$isOk(result))
				{
					return result;
				}
				errors = _List_Cons(result.a, errors);
			}
			return $elm$core$Result$Err($elm$json$Json$Decode$OneOf($elm$core$List$reverse(errors)));

		case 1:
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, decoder.a, _Json_wrap(value)));

		case 0:
			return $elm$core$Result$Ok(decoder.a);
	}
}

function _Json_runArrayDecoder(decoder, value, toElmValue)
{
	var len = value.length;
	var array = new Array(len);
	for (var i = 0; i < len; i++)
	{
		var result = _Json_runHelp(decoder, value[i]);
		if (!$elm$core$Result$isOk(result))
		{
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, i, result.a));
		}
		array[i] = result.a;
	}
	return $elm$core$Result$Ok(toElmValue(array));
}

function _Json_isArray(value)
{
	return Array.isArray(value) || (typeof FileList !== 'undefined' && value instanceof FileList);
}

function _Json_toElmArray(array)
{
	return A2($elm$core$Array$initialize, array.length, function(i) { return array[i]; });
}

function _Json_expecting(type, value)
{
	return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'Expecting ' + type, _Json_wrap(value)));
}


// EQUALITY

function _Json_equality(x, y)
{
	if (x === y)
	{
		return true;
	}

	if (x.$ !== y.$)
	{
		return false;
	}

	switch (x.$)
	{
		case 0:
		case 1:
			return x.a === y.a;

		case 2:
			return x.b === y.b;

		case 5:
			return x.c === y.c;

		case 3:
		case 4:
		case 8:
			return _Json_equality(x.b, y.b);

		case 6:
			return x.d === y.d && _Json_equality(x.b, y.b);

		case 7:
			return x.e === y.e && _Json_equality(x.b, y.b);

		case 9:
			return x.f === y.f && _Json_listEquality(x.g, y.g);

		case 10:
			return x.h === y.h && _Json_equality(x.b, y.b);

		case 11:
			return _Json_listEquality(x.g, y.g);
	}
}

function _Json_listEquality(aDecoders, bDecoders)
{
	var len = aDecoders.length;
	if (len !== bDecoders.length)
	{
		return false;
	}
	for (var i = 0; i < len; i++)
	{
		if (!_Json_equality(aDecoders[i], bDecoders[i]))
		{
			return false;
		}
	}
	return true;
}


// ENCODE

var _Json_encode = F2(function(indentLevel, value)
{
	return JSON.stringify(_Json_unwrap(value), null, indentLevel) + '';
});

function _Json_wrap_UNUSED(value) { return { $: 0, a: value }; }
function _Json_unwrap_UNUSED(value) { return value.a; }

function _Json_wrap(value) { return value; }
function _Json_unwrap(value) { return value; }

function _Json_emptyArray() { return []; }
function _Json_emptyObject() { return {}; }

var _Json_addField = F3(function(key, value, object)
{
	var unwrapped = _Json_unwrap(value);
	if (!(key === 'toJSON' && typeof unwrapped === 'function'))
	{
		object[key] = unwrapped;
	}
	return object;
});

function _Json_addEntry(func)
{
	return F2(function(entry, array)
	{
		array.push(_Json_unwrap(func(entry)));
		return array;
	});
}

var _Json_encodeNull = _Json_wrap(null);



function _Process_sleep(time)
{
	return _Scheduler_binding(function(callback) {
		var id = setTimeout(function() {
			callback(_Scheduler_succeed(_Utils_Tuple0));
		}, time);

		return function() { clearTimeout(id); };
	});
}




// PROGRAMS


var _Platform_worker = F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.bh,
		impl.bs,
		impl.bF,
		function() { return function() {} }
	);
});



// INITIALIZE A PROGRAM


function _Platform_initialize(flagDecoder, args, init, update, subscriptions, stepperBuilder)
{
	var result = A2(_Json_run, flagDecoder, _Json_wrap(args ? args['flags'] : undefined));
	$elm$core$Result$isOk(result) || _Debug_crash(2 /**_UNUSED/, _Json_errorToString(result.a) /**/);
	var managers = {};
	var initPair = init(result.a);
	var model = initPair.a;
	var stepper = stepperBuilder(sendToApp, model);
	var ports = _Platform_setupEffects(managers, sendToApp);

	function sendToApp(msg, viewMetadata)
	{
		var pair = A2(update, msg, model);
		stepper(model = pair.a, viewMetadata);
		_Platform_enqueueEffects(managers, pair.b, subscriptions(model));
	}

	_Platform_enqueueEffects(managers, initPair.b, subscriptions(model));

	return ports ? { ports: ports } : {};
}



// TRACK PRELOADS
//
// This is used by code in elm/browser and elm/http
// to register any HTTP requests that are triggered by init.
//


var _Platform_preload;


function _Platform_registerPreload(url)
{
	_Platform_preload.add(url);
}



// EFFECT MANAGERS


var _Platform_effectManagers = {};


function _Platform_setupEffects(managers, sendToApp)
{
	var ports;

	// setup all necessary effect managers
	for (var key in _Platform_effectManagers)
	{
		var manager = _Platform_effectManagers[key];

		if (manager.a)
		{
			ports = ports || {};
			ports[key] = manager.a(key, sendToApp);
		}

		managers[key] = _Platform_instantiateManager(manager, sendToApp);
	}

	return ports;
}


function _Platform_createManager(init, onEffects, onSelfMsg, cmdMap, subMap)
{
	return {
		b: init,
		c: onEffects,
		d: onSelfMsg,
		e: cmdMap,
		f: subMap
	};
}


function _Platform_instantiateManager(info, sendToApp)
{
	var router = {
		g: sendToApp,
		h: undefined
	};

	var onEffects = info.c;
	var onSelfMsg = info.d;
	var cmdMap = info.e;
	var subMap = info.f;

	function loop(state)
	{
		return A2(_Scheduler_andThen, loop, _Scheduler_receive(function(msg)
		{
			var value = msg.a;

			if (msg.$ === 0)
			{
				return A3(onSelfMsg, router, value, state);
			}

			return cmdMap && subMap
				? A4(onEffects, router, value.i, value.j, state)
				: A3(onEffects, router, cmdMap ? value.i : value.j, state);
		}));
	}

	return router.h = _Scheduler_rawSpawn(A2(_Scheduler_andThen, loop, info.b));
}



// ROUTING


var _Platform_sendToApp = F2(function(router, msg)
{
	return _Scheduler_binding(function(callback)
	{
		router.g(msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


var _Platform_sendToSelf = F2(function(router, msg)
{
	return A2(_Scheduler_send, router.h, {
		$: 0,
		a: msg
	});
});



// BAGS


function _Platform_leaf(home)
{
	return function(value)
	{
		return {
			$: 1,
			k: home,
			l: value
		};
	};
}


function _Platform_batch(list)
{
	return {
		$: 2,
		m: list
	};
}


var _Platform_map = F2(function(tagger, bag)
{
	return {
		$: 3,
		n: tagger,
		o: bag
	}
});



// PIPE BAGS INTO EFFECT MANAGERS
//
// Effects must be queued!
//
// Say your init contains a synchronous command, like Time.now or Time.here
//
//   - This will produce a batch of effects (FX_1)
//   - The synchronous task triggers the subsequent `update` call
//   - This will produce a batch of effects (FX_2)
//
// If we just start dispatching FX_2, subscriptions from FX_2 can be processed
// before subscriptions from FX_1. No good! Earlier versions of this code had
// this problem, leading to these reports:
//
//   https://github.com/elm/core/issues/980
//   https://github.com/elm/core/pull/981
//   https://github.com/elm/compiler/issues/1776
//
// The queue is necessary to avoid ordering issues for synchronous commands.


// Why use true/false here? Why not just check the length of the queue?
// The goal is to detect "are we currently dispatching effects?" If we
// are, we need to bail and let the ongoing while loop handle things.
//
// Now say the queue has 1 element. When we dequeue the final element,
// the queue will be empty, but we are still actively dispatching effects.
// So you could get queue jumping in a really tricky category of cases.
//
var _Platform_effectsQueue = [];
var _Platform_effectsActive = false;


function _Platform_enqueueEffects(managers, cmdBag, subBag)
{
	_Platform_effectsQueue.push({ p: managers, q: cmdBag, r: subBag });

	if (_Platform_effectsActive) return;

	_Platform_effectsActive = true;
	for (var fx; fx = _Platform_effectsQueue.shift(); )
	{
		_Platform_dispatchEffects(fx.p, fx.q, fx.r);
	}
	_Platform_effectsActive = false;
}


function _Platform_dispatchEffects(managers, cmdBag, subBag)
{
	var effectsDict = {};
	_Platform_gatherEffects(true, cmdBag, effectsDict, null);
	_Platform_gatherEffects(false, subBag, effectsDict, null);

	for (var home in managers)
	{
		_Scheduler_rawSend(managers[home], {
			$: 'fx',
			a: effectsDict[home] || { i: _List_Nil, j: _List_Nil }
		});
	}
}


function _Platform_gatherEffects(isCmd, bag, effectsDict, taggers)
{
	switch (bag.$)
	{
		case 1:
			var home = bag.k;
			var effect = _Platform_toEffect(isCmd, home, taggers, bag.l);
			effectsDict[home] = _Platform_insert(isCmd, effect, effectsDict[home]);
			return;

		case 2:
			for (var list = bag.m; list.b; list = list.b) // WHILE_CONS
			{
				_Platform_gatherEffects(isCmd, list.a, effectsDict, taggers);
			}
			return;

		case 3:
			_Platform_gatherEffects(isCmd, bag.o, effectsDict, {
				s: bag.n,
				t: taggers
			});
			return;
	}
}


function _Platform_toEffect(isCmd, home, taggers, value)
{
	function applyTaggers(x)
	{
		for (var temp = taggers; temp; temp = temp.t)
		{
			x = temp.s(x);
		}
		return x;
	}

	var map = isCmd
		? _Platform_effectManagers[home].e
		: _Platform_effectManagers[home].f;

	return A2(map, applyTaggers, value)
}


function _Platform_insert(isCmd, newEffect, effects)
{
	effects = effects || { i: _List_Nil, j: _List_Nil };

	isCmd
		? (effects.i = _List_Cons(newEffect, effects.i))
		: (effects.j = _List_Cons(newEffect, effects.j));

	return effects;
}



// PORTS


function _Platform_checkPortName(name)
{
	if (_Platform_effectManagers[name])
	{
		_Debug_crash(3, name)
	}
}



// OUTGOING PORTS


function _Platform_outgoingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		e: _Platform_outgoingPortMap,
		u: converter,
		a: _Platform_setupOutgoingPort
	};
	return _Platform_leaf(name);
}


var _Platform_outgoingPortMap = F2(function(tagger, value) { return value; });


function _Platform_setupOutgoingPort(name)
{
	var subs = [];
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Process_sleep(0);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, cmdList, state)
	{
		for ( ; cmdList.b; cmdList = cmdList.b) // WHILE_CONS
		{
			// grab a separate reference to subs in case unsubscribe is called
			var currentSubs = subs;
			var value = _Json_unwrap(converter(cmdList.a));
			for (var i = 0; i < currentSubs.length; i++)
			{
				currentSubs[i](value);
			}
		}
		return init;
	});

	// PUBLIC API

	function subscribe(callback)
	{
		subs.push(callback);
	}

	function unsubscribe(callback)
	{
		// copy subs into a new array in case unsubscribe is called within a
		// subscribed callback
		subs = subs.slice();
		var index = subs.indexOf(callback);
		if (index >= 0)
		{
			subs.splice(index, 1);
		}
	}

	return {
		subscribe: subscribe,
		unsubscribe: unsubscribe
	};
}



// INCOMING PORTS


function _Platform_incomingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		f: _Platform_incomingPortMap,
		u: converter,
		a: _Platform_setupIncomingPort
	};
	return _Platform_leaf(name);
}


var _Platform_incomingPortMap = F2(function(tagger, finalTagger)
{
	return function(value)
	{
		return tagger(finalTagger(value));
	};
});


function _Platform_setupIncomingPort(name, sendToApp)
{
	var subs = _List_Nil;
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Scheduler_succeed(null);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, subList, state)
	{
		subs = subList;
		return init;
	});

	// PUBLIC API

	function send(incomingValue)
	{
		var result = A2(_Json_run, converter, _Json_wrap(incomingValue));

		$elm$core$Result$isOk(result) || _Debug_crash(4, name, result.a);

		var value = result.a;
		for (var temp = subs; temp.b; temp = temp.b) // WHILE_CONS
		{
			sendToApp(temp.a(value));
		}
	}

	return { send: send };
}



// EXPORT ELM MODULES
//
// Have DEBUG and PROD versions so that we can (1) give nicer errors in
// debug mode and (2) not pay for the bits needed for that in prod mode.
//


function _Platform_export(exports)
{
	scope['Elm']
		? _Platform_mergeExportsProd(scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsProd(obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6)
				: _Platform_mergeExportsProd(obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}


function _Platform_export_UNUSED(exports)
{
	scope['Elm']
		? _Platform_mergeExportsDebug('Elm', scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsDebug(moduleName, obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6, moduleName)
				: _Platform_mergeExportsDebug(moduleName + '.' + name, obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}




// HELPERS


var _VirtualDom_divertHrefToApp;

var _VirtualDom_doc = typeof document !== 'undefined' ? document : {};


function _VirtualDom_appendChild(parent, child)
{
	parent.appendChild(child);
}

var _VirtualDom_init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	/**/
	var node = args['node'];
	//*/
	/**_UNUSED/
	var node = args && args['node'] ? args['node'] : _Debug_crash(0);
	//*/

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});



// TEXT


function _VirtualDom_text(string)
{
	return {
		$: 0,
		a: string
	};
}



// NODE


var _VirtualDom_nodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 1,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_node = _VirtualDom_nodeNS(undefined);



// KEYED NODE


var _VirtualDom_keyedNodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 2,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_keyedNode = _VirtualDom_keyedNodeNS(undefined);



// CUSTOM


function _VirtualDom_custom(factList, model, render, diff)
{
	return {
		$: 3,
		d: _VirtualDom_organizeFacts(factList),
		g: model,
		h: render,
		i: diff
	};
}



// MAP


var _VirtualDom_map = F2(function(tagger, node)
{
	return {
		$: 4,
		j: tagger,
		k: node,
		b: 1 + (node.b || 0)
	};
});



// LAZY


function _VirtualDom_thunk(refs, thunk)
{
	return {
		$: 5,
		l: refs,
		m: thunk,
		k: undefined
	};
}

var _VirtualDom_lazy = F2(function(func, a)
{
	return _VirtualDom_thunk([func, a], function() {
		return func(a);
	});
});

var _VirtualDom_lazy2 = F3(function(func, a, b)
{
	return _VirtualDom_thunk([func, a, b], function() {
		return A2(func, a, b);
	});
});

var _VirtualDom_lazy3 = F4(function(func, a, b, c)
{
	return _VirtualDom_thunk([func, a, b, c], function() {
		return A3(func, a, b, c);
	});
});

var _VirtualDom_lazy4 = F5(function(func, a, b, c, d)
{
	return _VirtualDom_thunk([func, a, b, c, d], function() {
		return A4(func, a, b, c, d);
	});
});

var _VirtualDom_lazy5 = F6(function(func, a, b, c, d, e)
{
	return _VirtualDom_thunk([func, a, b, c, d, e], function() {
		return A5(func, a, b, c, d, e);
	});
});

var _VirtualDom_lazy6 = F7(function(func, a, b, c, d, e, f)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f], function() {
		return A6(func, a, b, c, d, e, f);
	});
});

var _VirtualDom_lazy7 = F8(function(func, a, b, c, d, e, f, g)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g], function() {
		return A7(func, a, b, c, d, e, f, g);
	});
});

var _VirtualDom_lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});



// FACTS


var _VirtualDom_on = F2(function(key, handler)
{
	return {
		$: 'a0',
		n: key,
		o: handler
	};
});
var _VirtualDom_style = F2(function(key, value)
{
	return {
		$: 'a1',
		n: key,
		o: value
	};
});
var _VirtualDom_property = F2(function(key, value)
{
	return {
		$: 'a2',
		n: key,
		o: value
	};
});
var _VirtualDom_attribute = F2(function(key, value)
{
	return {
		$: 'a3',
		n: key,
		o: value
	};
});
var _VirtualDom_attributeNS = F3(function(namespace, key, value)
{
	return {
		$: 'a4',
		n: key,
		o: { f: namespace, o: value }
	};
});



// XSS ATTACK VECTOR CHECKS
//
// For some reason, tabs can appear in href protocols and it still works.
// So '\tjava\tSCRIPT:alert("!!!")' and 'javascript:alert("!!!")' are the same
// in practice. That is why _VirtualDom_RE_js and _VirtualDom_RE_js_html look
// so freaky.
//
// Pulling the regular expressions out to the top level gives a slight speed
// boost in small benchmarks (4-10%) but hoisting values to reduce allocation
// can be unpredictable in large programs where JIT may have a harder time with
// functions are not fully self-contained. The benefit is more that the js and
// js_html ones are so weird that I prefer to see them near each other.


var _VirtualDom_RE_script = /(^|:)script$/i;
var _VirtualDom_RE_on_formAction = /^(on|formAction$)/i;
var _VirtualDom_RE_js = /^[\0-\x20\s]*j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i;
var _VirtualDom_RE_js_html = /^[\0-\x20\s]*(j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:|d\s*a\s*t\s*a\s*:\s*t\s*e\s*x\s*t\s*\/\s*h\s*t\s*m\s*l\s*(,|;))/i;


function _VirtualDom_noScript(tag)
{
	return _VirtualDom_RE_script.test(tag) ? 'p' : tag;
}

function _VirtualDom_noOnOrFormAction(key)
{
	return _VirtualDom_RE_on_formAction.test(key) ? 'data-' + key : key;
}

function _VirtualDom_noInnerHtmlOrFormAction(key)
{
	return key == 'innerHTML' || key == 'outerHTML' || key == 'formAction' || key == '\x5F_proto_\x5F' ? 'data-' + key : key;
}

function _VirtualDom_noJavaScriptUri(value)
{
	return _VirtualDom_RE_js.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlUri(value)
{
	return _VirtualDom_RE_js_html.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlJson(value)
{
	return (
		(typeof _Json_unwrap(value) === 'string' && _VirtualDom_RE_js_html.test(_Json_unwrap(value)))
		||
		(Array.isArray(_Json_unwrap(value)) && _VirtualDom_RE_js_html.test(String(_Json_unwrap(value))))
	)
		? _Json_wrap(
			/**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		) : value;
}



// MAP FACTS


var _VirtualDom_mapAttribute = F2(function(func, attr)
{
	return (attr.$ === 'a0')
		? A2(_VirtualDom_on, attr.n, _VirtualDom_mapHandler(func, attr.o))
		: attr;
});

function _VirtualDom_mapHandler(func, handler)
{
	var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

	// 0 = Normal
	// 1 = MayStopPropagation
	// 2 = MayPreventDefault
	// 3 = Custom

	return {
		$: handler.$,
		a:
			!tag
				? A2($elm$json$Json$Decode$map, func, handler.a)
				:
			A3($elm$json$Json$Decode$map2,
				tag < 3
					? _VirtualDom_mapEventTuple
					: _VirtualDom_mapEventRecord,
				$elm$json$Json$Decode$succeed(func),
				handler.a
			)
	};
}

var _VirtualDom_mapEventTuple = F2(function(func, tuple)
{
	return _Utils_Tuple2(func(tuple.a), tuple.b);
});

var _VirtualDom_mapEventRecord = F2(function(func, record)
{
	return {
		at: func(record.at),
		aA: record.aA,
		az: record.az
	}
});



// ORGANIZE FACTS


function _VirtualDom_organizeFacts(factList)
{
	for (var facts = {}; factList.b; factList = factList.b) // WHILE_CONS
	{
		var entry = factList.a;

		var tag = entry.$;
		var key = entry.n;
		var value = entry.o;

		if (tag === 'a2')
		{
			(key === 'className')
				? _VirtualDom_addClass(facts, key, _Json_unwrap(value))
				: facts[key] = _Json_unwrap(value);

			continue;
		}

		var subFacts = facts[tag] || (facts[tag] = {});
		(tag === 'a3' && key === 'class')
			? _VirtualDom_addClass(subFacts, key, value)
			: subFacts[key] = value;
	}

	return facts;
}

function _VirtualDom_addClass(object, key, newClass)
{
	var classes = object[key];
	object[key] = classes ? classes + ' ' + newClass : newClass;
}



// RENDER


function _VirtualDom_render(vNode, eventNode)
{
	var tag = vNode.$;

	if (tag === 5)
	{
		return _VirtualDom_render(vNode.k || (vNode.k = vNode.m()), eventNode);
	}

	if (tag === 0)
	{
		return _VirtualDom_doc.createTextNode(vNode.a);
	}

	if (tag === 4)
	{
		var subNode = vNode.k;
		var tagger = vNode.j;

		while (subNode.$ === 4)
		{
			typeof tagger !== 'object'
				? tagger = [tagger, subNode.j]
				: tagger.push(subNode.j);

			subNode = subNode.k;
		}

		var subEventRoot = { j: tagger, p: eventNode };
		var domNode = _VirtualDom_render(subNode, subEventRoot);
		domNode.elm_event_node_ref = subEventRoot;
		return domNode;
	}

	if (tag === 3)
	{
		var domNode = vNode.h(vNode.g);
		_VirtualDom_applyFacts(domNode, eventNode, vNode.d);
		return domNode;
	}

	// at this point `tag` must be 1 or 2

	var domNode = vNode.f
		? _VirtualDom_doc.createElementNS(vNode.f, vNode.c)
		: _VirtualDom_doc.createElement(vNode.c);

	if (_VirtualDom_divertHrefToApp && vNode.c == 'a')
	{
		domNode.addEventListener('click', _VirtualDom_divertHrefToApp(domNode));
	}

	_VirtualDom_applyFacts(domNode, eventNode, vNode.d);

	for (var kids = vNode.e, i = 0; i < kids.length; i++)
	{
		_VirtualDom_appendChild(domNode, _VirtualDom_render(tag === 1 ? kids[i] : kids[i].b, eventNode));
	}

	return domNode;
}



// APPLY FACTS


function _VirtualDom_applyFacts(domNode, eventNode, facts)
{
	for (var key in facts)
	{
		var value = facts[key];

		key === 'a1'
			? _VirtualDom_applyStyles(domNode, value)
			:
		key === 'a0'
			? _VirtualDom_applyEvents(domNode, eventNode, value)
			:
		key === 'a3'
			? _VirtualDom_applyAttrs(domNode, value)
			:
		key === 'a4'
			? _VirtualDom_applyAttrsNS(domNode, value)
			:
		((key !== 'value' && key !== 'checked') || domNode[key] !== value) && (domNode[key] = value);
	}
}



// APPLY STYLES


function _VirtualDom_applyStyles(domNode, styles)
{
	var domNodeStyle = domNode.style;

	for (var key in styles)
	{
		domNodeStyle[key] = styles[key];
	}
}



// APPLY ATTRS


function _VirtualDom_applyAttrs(domNode, attrs)
{
	for (var key in attrs)
	{
		var value = attrs[key];
		typeof value !== 'undefined'
			? domNode.setAttribute(key, value)
			: domNode.removeAttribute(key);
	}
}



// APPLY NAMESPACED ATTRS


function _VirtualDom_applyAttrsNS(domNode, nsAttrs)
{
	for (var key in nsAttrs)
	{
		var pair = nsAttrs[key];
		var namespace = pair.f;
		var value = pair.o;

		typeof value !== 'undefined'
			? domNode.setAttributeNS(namespace, key, value)
			: domNode.removeAttributeNS(namespace, key);
	}
}



// APPLY EVENTS


function _VirtualDom_applyEvents(domNode, eventNode, events)
{
	var allCallbacks = domNode.elmFs || (domNode.elmFs = {});

	for (var key in events)
	{
		var newHandler = events[key];
		var oldCallback = allCallbacks[key];

		if (!newHandler)
		{
			domNode.removeEventListener(key, oldCallback);
			allCallbacks[key] = undefined;
			continue;
		}

		if (oldCallback)
		{
			var oldHandler = oldCallback.q;
			if (oldHandler.$ === newHandler.$)
			{
				oldCallback.q = newHandler;
				continue;
			}
			domNode.removeEventListener(key, oldCallback);
		}

		oldCallback = _VirtualDom_makeCallback(eventNode, newHandler);
		domNode.addEventListener(key, oldCallback,
			_VirtualDom_passiveSupported
			&& { passive: $elm$virtual_dom$VirtualDom$toHandlerInt(newHandler) < 2 }
		);
		allCallbacks[key] = oldCallback;
	}
}



// PASSIVE EVENTS


var _VirtualDom_passiveSupported;

try
{
	window.addEventListener('t', null, Object.defineProperty({}, 'passive', {
		get: function() { _VirtualDom_passiveSupported = true; }
	}));
}
catch(e) {}



// EVENT HANDLERS


function _VirtualDom_makeCallback(eventNode, initialHandler)
{
	function callback(event)
	{
		var handler = callback.q;
		var result = _Json_runHelp(handler.a, event);

		if (!$elm$core$Result$isOk(result))
		{
			return;
		}

		var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

		// 0 = Normal
		// 1 = MayStopPropagation
		// 2 = MayPreventDefault
		// 3 = Custom

		var value = result.a;
		var message = !tag ? value : tag < 3 ? value.a : value.at;
		var stopPropagation = tag == 1 ? value.b : tag == 3 && value.aA;
		var currentEventNode = (
			stopPropagation && event.stopPropagation(),
			(tag == 2 ? value.b : tag == 3 && value.az) && event.preventDefault(),
			eventNode
		);
		var tagger;
		var i;
		while (tagger = currentEventNode.j)
		{
			if (typeof tagger == 'function')
			{
				message = tagger(message);
			}
			else
			{
				for (var i = tagger.length; i--; )
				{
					message = tagger[i](message);
				}
			}
			currentEventNode = currentEventNode.p;
		}
		currentEventNode(message, stopPropagation); // stopPropagation implies isSync
	}

	callback.q = initialHandler;

	return callback;
}

function _VirtualDom_equalEvents(x, y)
{
	return x.$ == y.$ && _Json_equality(x.a, y.a);
}



// DIFF


// TODO: Should we do patches like in iOS?
//
// type Patch
//   = At Int Patch
//   | Batch (List Patch)
//   | Change ...
//
// How could it not be better?
//
function _VirtualDom_diff(x, y)
{
	var patches = [];
	_VirtualDom_diffHelp(x, y, patches, 0);
	return patches;
}


function _VirtualDom_pushPatch(patches, type, index, data)
{
	var patch = {
		$: type,
		r: index,
		s: data,
		t: undefined,
		u: undefined
	};
	patches.push(patch);
	return patch;
}


function _VirtualDom_diffHelp(x, y, patches, index)
{
	if (x === y)
	{
		return;
	}

	var xType = x.$;
	var yType = y.$;

	// Bail if you run into different types of nodes. Implies that the
	// structure has changed significantly and it's not worth a diff.
	if (xType !== yType)
	{
		if (xType === 1 && yType === 2)
		{
			y = _VirtualDom_dekey(y);
			yType = 1;
		}
		else
		{
			_VirtualDom_pushPatch(patches, 0, index, y);
			return;
		}
	}

	// Now we know that both nodes are the same $.
	switch (yType)
	{
		case 5:
			var xRefs = x.l;
			var yRefs = y.l;
			var i = xRefs.length;
			var same = i === yRefs.length;
			while (same && i--)
			{
				same = xRefs[i] === yRefs[i];
			}
			if (same)
			{
				y.k = x.k;
				return;
			}
			y.k = y.m();
			var subPatches = [];
			_VirtualDom_diffHelp(x.k, y.k, subPatches, 0);
			subPatches.length > 0 && _VirtualDom_pushPatch(patches, 1, index, subPatches);
			return;

		case 4:
			// gather nested taggers
			var xTaggers = x.j;
			var yTaggers = y.j;
			var nesting = false;

			var xSubNode = x.k;
			while (xSubNode.$ === 4)
			{
				nesting = true;

				typeof xTaggers !== 'object'
					? xTaggers = [xTaggers, xSubNode.j]
					: xTaggers.push(xSubNode.j);

				xSubNode = xSubNode.k;
			}

			var ySubNode = y.k;
			while (ySubNode.$ === 4)
			{
				nesting = true;

				typeof yTaggers !== 'object'
					? yTaggers = [yTaggers, ySubNode.j]
					: yTaggers.push(ySubNode.j);

				ySubNode = ySubNode.k;
			}

			// Just bail if different numbers of taggers. This implies the
			// structure of the virtual DOM has changed.
			if (nesting && xTaggers.length !== yTaggers.length)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			// check if taggers are "the same"
			if (nesting ? !_VirtualDom_pairwiseRefEqual(xTaggers, yTaggers) : xTaggers !== yTaggers)
			{
				_VirtualDom_pushPatch(patches, 2, index, yTaggers);
			}

			// diff everything below the taggers
			_VirtualDom_diffHelp(xSubNode, ySubNode, patches, index + 1);
			return;

		case 0:
			if (x.a !== y.a)
			{
				_VirtualDom_pushPatch(patches, 3, index, y.a);
			}
			return;

		case 1:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKids);
			return;

		case 2:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKeyedKids);
			return;

		case 3:
			if (x.h !== y.h)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
			factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

			var patch = y.i(x.g, y.g);
			patch && _VirtualDom_pushPatch(patches, 5, index, patch);

			return;
	}
}

// assumes the incoming arrays are the same length
function _VirtualDom_pairwiseRefEqual(as, bs)
{
	for (var i = 0; i < as.length; i++)
	{
		if (as[i] !== bs[i])
		{
			return false;
		}
	}

	return true;
}

function _VirtualDom_diffNodes(x, y, patches, index, diffKids)
{
	// Bail if obvious indicators have changed. Implies more serious
	// structural changes such that it's not worth it to diff.
	if (x.c !== y.c || x.f !== y.f)
	{
		_VirtualDom_pushPatch(patches, 0, index, y);
		return;
	}

	var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
	factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

	diffKids(x, y, patches, index);
}



// DIFF FACTS


// TODO Instead of creating a new diff object, it's possible to just test if
// there *is* a diff. During the actual patch, do the diff again and make the
// modifications directly. This way, there's no new allocations. Worth it?
function _VirtualDom_diffFacts(x, y, category)
{
	var diff;

	// look for changes and removals
	for (var xKey in x)
	{
		if (xKey === 'a1' || xKey === 'a0' || xKey === 'a3' || xKey === 'a4')
		{
			var subDiff = _VirtualDom_diffFacts(x[xKey], y[xKey] || {}, xKey);
			if (subDiff)
			{
				diff = diff || {};
				diff[xKey] = subDiff;
			}
			continue;
		}

		// remove if not in the new facts
		if (!(xKey in y))
		{
			diff = diff || {};
			diff[xKey] =
				!category
					? (typeof x[xKey] === 'string' ? '' : null)
					:
				(category === 'a1')
					? ''
					:
				(category === 'a0' || category === 'a3')
					? undefined
					:
				{ f: x[xKey].f, o: undefined };

			continue;
		}

		var xValue = x[xKey];
		var yValue = y[xKey];

		// reference equal, so don't worry about it
		if (xValue === yValue && xKey !== 'value' && xKey !== 'checked'
			|| category === 'a0' && _VirtualDom_equalEvents(xValue, yValue))
		{
			continue;
		}

		diff = diff || {};
		diff[xKey] = yValue;
	}

	// add new stuff
	for (var yKey in y)
	{
		if (!(yKey in x))
		{
			diff = diff || {};
			diff[yKey] = y[yKey];
		}
	}

	return diff;
}



// DIFF KIDS


function _VirtualDom_diffKids(xParent, yParent, patches, index)
{
	var xKids = xParent.e;
	var yKids = yParent.e;

	var xLen = xKids.length;
	var yLen = yKids.length;

	// FIGURE OUT IF THERE ARE INSERTS OR REMOVALS

	if (xLen > yLen)
	{
		_VirtualDom_pushPatch(patches, 6, index, {
			v: yLen,
			i: xLen - yLen
		});
	}
	else if (xLen < yLen)
	{
		_VirtualDom_pushPatch(patches, 7, index, {
			v: xLen,
			e: yKids
		});
	}

	// PAIRWISE DIFF EVERYTHING ELSE

	for (var minLen = xLen < yLen ? xLen : yLen, i = 0; i < minLen; i++)
	{
		var xKid = xKids[i];
		_VirtualDom_diffHelp(xKid, yKids[i], patches, ++index);
		index += xKid.b || 0;
	}
}



// KEYED DIFF


function _VirtualDom_diffKeyedKids(xParent, yParent, patches, rootIndex)
{
	var localPatches = [];

	var changes = {}; // Dict String Entry
	var inserts = []; // Array { index : Int, entry : Entry }
	// type Entry = { tag : String, vnode : VNode, index : Int, data : _ }

	var xKids = xParent.e;
	var yKids = yParent.e;
	var xLen = xKids.length;
	var yLen = yKids.length;
	var xIndex = 0;
	var yIndex = 0;

	var index = rootIndex;

	while (xIndex < xLen && yIndex < yLen)
	{
		var x = xKids[xIndex];
		var y = yKids[yIndex];

		var xKey = x.a;
		var yKey = y.a;
		var xNode = x.b;
		var yNode = y.b;

		var newMatch = undefined;
		var oldMatch = undefined;

		// check if keys match

		if (xKey === yKey)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNode, localPatches, index);
			index += xNode.b || 0;

			xIndex++;
			yIndex++;
			continue;
		}

		// look ahead 1 to detect insertions and removals.

		var xNext = xKids[xIndex + 1];
		var yNext = yKids[yIndex + 1];

		if (xNext)
		{
			var xNextKey = xNext.a;
			var xNextNode = xNext.b;
			oldMatch = yKey === xNextKey;
		}

		if (yNext)
		{
			var yNextKey = yNext.a;
			var yNextNode = yNext.b;
			newMatch = xKey === yNextKey;
		}


		// swap x and y
		if (newMatch && oldMatch)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			_VirtualDom_insertNode(changes, localPatches, xKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNextNode, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		// insert y
		if (newMatch)
		{
			index++;
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			index += xNode.b || 0;

			xIndex += 1;
			yIndex += 2;
			continue;
		}

		// remove x
		if (oldMatch)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 1;
			continue;
		}

		// remove x, insert y
		if (xNext && xNextKey === yNextKey)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNextNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		break;
	}

	// eat up any remaining nodes with removeNode and insertNode

	while (xIndex < xLen)
	{
		index++;
		var x = xKids[xIndex];
		var xNode = x.b;
		_VirtualDom_removeNode(changes, localPatches, x.a, xNode, index);
		index += xNode.b || 0;
		xIndex++;
	}

	while (yIndex < yLen)
	{
		var endInserts = endInserts || [];
		var y = yKids[yIndex];
		_VirtualDom_insertNode(changes, localPatches, y.a, y.b, undefined, endInserts);
		yIndex++;
	}

	if (localPatches.length > 0 || inserts.length > 0 || endInserts)
	{
		_VirtualDom_pushPatch(patches, 8, rootIndex, {
			w: localPatches,
			x: inserts,
			y: endInserts
		});
	}
}



// CHANGES FROM KEYED DIFF


var _VirtualDom_POSTFIX = '_elmW6BL';


function _VirtualDom_insertNode(changes, localPatches, key, vnode, yIndex, inserts)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		entry = {
			c: 0,
			z: vnode,
			r: yIndex,
			s: undefined
		};

		inserts.push({ r: yIndex, A: entry });
		changes[key] = entry;

		return;
	}

	// this key was removed earlier, a match!
	if (entry.c === 1)
	{
		inserts.push({ r: yIndex, A: entry });

		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(entry.z, vnode, subPatches, entry.r);
		entry.r = yIndex;
		entry.s.s = {
			w: subPatches,
			A: entry
		};

		return;
	}

	// this key has already been inserted or moved, a duplicate!
	_VirtualDom_insertNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, yIndex, inserts);
}


function _VirtualDom_removeNode(changes, localPatches, key, vnode, index)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		var patch = _VirtualDom_pushPatch(localPatches, 9, index, undefined);

		changes[key] = {
			c: 1,
			z: vnode,
			r: index,
			s: patch
		};

		return;
	}

	// this key was inserted earlier, a match!
	if (entry.c === 0)
	{
		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(vnode, entry.z, subPatches, index);

		_VirtualDom_pushPatch(localPatches, 9, index, {
			w: subPatches,
			A: entry
		});

		return;
	}

	// this key has already been removed or moved, a duplicate!
	_VirtualDom_removeNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, index);
}



// ADD DOM NODES
//
// Each DOM node has an "index" assigned in order of traversal. It is important
// to minimize our crawl over the actual DOM, so these indexes (along with the
// descendantsCount of virtual nodes) let us skip touching entire subtrees of
// the DOM if we know there are no patches there.


function _VirtualDom_addDomNodes(domNode, vNode, patches, eventNode)
{
	_VirtualDom_addDomNodesHelp(domNode, vNode, patches, 0, 0, vNode.b, eventNode);
}


// assumes `patches` is non-empty and indexes increase monotonically.
function _VirtualDom_addDomNodesHelp(domNode, vNode, patches, i, low, high, eventNode)
{
	var patch = patches[i];
	var index = patch.r;

	while (index === low)
	{
		var patchType = patch.$;

		if (patchType === 1)
		{
			_VirtualDom_addDomNodes(domNode, vNode.k, patch.s, eventNode);
		}
		else if (patchType === 8)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var subPatches = patch.s.w;
			if (subPatches.length > 0)
			{
				_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
			}
		}
		else if (patchType === 9)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var data = patch.s;
			if (data)
			{
				data.A.s = domNode;
				var subPatches = data.w;
				if (subPatches.length > 0)
				{
					_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
				}
			}
		}
		else
		{
			patch.t = domNode;
			patch.u = eventNode;
		}

		i++;

		if (!(patch = patches[i]) || (index = patch.r) > high)
		{
			return i;
		}
	}

	var tag = vNode.$;

	if (tag === 4)
	{
		var subNode = vNode.k;

		while (subNode.$ === 4)
		{
			subNode = subNode.k;
		}

		return _VirtualDom_addDomNodesHelp(domNode, subNode, patches, i, low + 1, high, domNode.elm_event_node_ref);
	}

	// tag must be 1 or 2 at this point

	var vKids = vNode.e;
	var childNodes = domNode.childNodes;
	for (var j = 0; j < vKids.length; j++)
	{
		low++;
		var vKid = tag === 1 ? vKids[j] : vKids[j].b;
		var nextLow = low + (vKid.b || 0);
		if (low <= index && index <= nextLow)
		{
			i = _VirtualDom_addDomNodesHelp(childNodes[j], vKid, patches, i, low, nextLow, eventNode);
			if (!(patch = patches[i]) || (index = patch.r) > high)
			{
				return i;
			}
		}
		low = nextLow;
	}
	return i;
}



// APPLY PATCHES


function _VirtualDom_applyPatches(rootDomNode, oldVirtualNode, patches, eventNode)
{
	if (patches.length === 0)
	{
		return rootDomNode;
	}

	_VirtualDom_addDomNodes(rootDomNode, oldVirtualNode, patches, eventNode);
	return _VirtualDom_applyPatchesHelp(rootDomNode, patches);
}

function _VirtualDom_applyPatchesHelp(rootDomNode, patches)
{
	for (var i = 0; i < patches.length; i++)
	{
		var patch = patches[i];
		var localDomNode = patch.t
		var newNode = _VirtualDom_applyPatch(localDomNode, patch);
		if (localDomNode === rootDomNode)
		{
			rootDomNode = newNode;
		}
	}
	return rootDomNode;
}

function _VirtualDom_applyPatch(domNode, patch)
{
	switch (patch.$)
	{
		case 0:
			return _VirtualDom_applyPatchRedraw(domNode, patch.s, patch.u);

		case 4:
			_VirtualDom_applyFacts(domNode, patch.u, patch.s);
			return domNode;

		case 3:
			domNode.replaceData(0, domNode.length, patch.s);
			return domNode;

		case 1:
			return _VirtualDom_applyPatchesHelp(domNode, patch.s);

		case 2:
			if (domNode.elm_event_node_ref)
			{
				domNode.elm_event_node_ref.j = patch.s;
			}
			else
			{
				domNode.elm_event_node_ref = { j: patch.s, p: patch.u };
			}
			return domNode;

		case 6:
			var data = patch.s;
			for (var i = 0; i < data.i; i++)
			{
				domNode.removeChild(domNode.childNodes[data.v]);
			}
			return domNode;

		case 7:
			var data = patch.s;
			var kids = data.e;
			var i = data.v;
			var theEnd = domNode.childNodes[i];
			for (; i < kids.length; i++)
			{
				domNode.insertBefore(_VirtualDom_render(kids[i], patch.u), theEnd);
			}
			return domNode;

		case 9:
			var data = patch.s;
			if (!data)
			{
				domNode.parentNode.removeChild(domNode);
				return domNode;
			}
			var entry = data.A;
			if (typeof entry.r !== 'undefined')
			{
				domNode.parentNode.removeChild(domNode);
			}
			entry.s = _VirtualDom_applyPatchesHelp(domNode, data.w);
			return domNode;

		case 8:
			return _VirtualDom_applyPatchReorder(domNode, patch);

		case 5:
			return patch.s(domNode);

		default:
			_Debug_crash(10); // 'Ran into an unknown patch!'
	}
}


function _VirtualDom_applyPatchRedraw(domNode, vNode, eventNode)
{
	var parentNode = domNode.parentNode;
	var newNode = _VirtualDom_render(vNode, eventNode);

	if (!newNode.elm_event_node_ref)
	{
		newNode.elm_event_node_ref = domNode.elm_event_node_ref;
	}

	if (parentNode && newNode !== domNode)
	{
		parentNode.replaceChild(newNode, domNode);
	}
	return newNode;
}


function _VirtualDom_applyPatchReorder(domNode, patch)
{
	var data = patch.s;

	// remove end inserts
	var frag = _VirtualDom_applyPatchReorderEndInsertsHelp(data.y, patch);

	// removals
	domNode = _VirtualDom_applyPatchesHelp(domNode, data.w);

	// inserts
	var inserts = data.x;
	for (var i = 0; i < inserts.length; i++)
	{
		var insert = inserts[i];
		var entry = insert.A;
		var node = entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u);
		domNode.insertBefore(node, domNode.childNodes[insert.r]);
	}

	// add end inserts
	if (frag)
	{
		_VirtualDom_appendChild(domNode, frag);
	}

	return domNode;
}


function _VirtualDom_applyPatchReorderEndInsertsHelp(endInserts, patch)
{
	if (!endInserts)
	{
		return;
	}

	var frag = _VirtualDom_doc.createDocumentFragment();
	for (var i = 0; i < endInserts.length; i++)
	{
		var insert = endInserts[i];
		var entry = insert.A;
		_VirtualDom_appendChild(frag, entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u)
		);
	}
	return frag;
}


function _VirtualDom_virtualize(node)
{
	// TEXT NODES

	if (node.nodeType === 3)
	{
		return _VirtualDom_text(node.textContent);
	}


	// WEIRD NODES

	if (node.nodeType !== 1)
	{
		return _VirtualDom_text('');
	}


	// ELEMENT NODES

	var attrList = _List_Nil;
	var attrs = node.attributes;
	for (var i = attrs.length; i--; )
	{
		var attr = attrs[i];
		var name = attr.name;
		var value = attr.value;
		attrList = _List_Cons( A2(_VirtualDom_attribute, name, value), attrList );
	}

	var tag = node.tagName.toLowerCase();
	var kidList = _List_Nil;
	var kids = node.childNodes;

	for (var i = kids.length; i--; )
	{
		kidList = _List_Cons(_VirtualDom_virtualize(kids[i]), kidList);
	}
	return A3(_VirtualDom_node, tag, attrList, kidList);
}

function _VirtualDom_dekey(keyedNode)
{
	var keyedKids = keyedNode.e;
	var len = keyedKids.length;
	var kids = new Array(len);
	for (var i = 0; i < len; i++)
	{
		kids[i] = keyedKids[i].b;
	}

	return {
		$: 1,
		c: keyedNode.c,
		d: keyedNode.d,
		e: kids,
		f: keyedNode.f,
		b: keyedNode.b
	};
}



var _Bitwise_and = F2(function(a, b)
{
	return a & b;
});

var _Bitwise_or = F2(function(a, b)
{
	return a | b;
});

var _Bitwise_xor = F2(function(a, b)
{
	return a ^ b;
});

function _Bitwise_complement(a)
{
	return ~a;
};

var _Bitwise_shiftLeftBy = F2(function(offset, a)
{
	return a << offset;
});

var _Bitwise_shiftRightBy = F2(function(offset, a)
{
	return a >> offset;
});

var _Bitwise_shiftRightZfBy = F2(function(offset, a)
{
	return a >>> offset;
});




// ELEMENT


var _Debugger_element;

var _Browser_element = _Debugger_element || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.bh,
		impl.bs,
		impl.bF,
		function(sendToApp, initialModel) {
			var view = impl.bj;
			/**/
			var domNode = args['node'];
			//*/
			/**_UNUSED/
			var domNode = args && args['node'] ? args['node'] : _Debug_crash(0);
			//*/
			var currNode = _VirtualDom_virtualize(domNode);

			return _Browser_makeAnimator(initialModel, function(model)
			{
				var nextNode = view(model);
				var patches = _VirtualDom_diff(currNode, nextNode);
				domNode = _VirtualDom_applyPatches(domNode, currNode, patches, sendToApp);
				currNode = nextNode;
			});
		}
	);
});



// DOCUMENT


var _Debugger_document;

var _Browser_document = _Debugger_document || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.bh,
		impl.bs,
		impl.bF,
		function(sendToApp, initialModel) {
			var divertHrefToApp = impl.ap && impl.ap(sendToApp)
			var view = impl.bj;
			var title = _VirtualDom_doc.title;
			var bodyNode = _VirtualDom_doc.body;
			var currNode = _VirtualDom_virtualize(bodyNode);
			return _Browser_makeAnimator(initialModel, function(model)
			{
				_VirtualDom_divertHrefToApp = divertHrefToApp;
				var doc = view(model);
				var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.be);
				var patches = _VirtualDom_diff(currNode, nextNode);
				bodyNode = _VirtualDom_applyPatches(bodyNode, currNode, patches, sendToApp);
				currNode = nextNode;
				_VirtualDom_divertHrefToApp = 0;
				(title !== doc.bm) && (_VirtualDom_doc.title = title = doc.bm);
			});
		}
	);
});



// ANIMATION


var _Browser_cancelAnimationFrame =
	typeof cancelAnimationFrame !== 'undefined'
		? cancelAnimationFrame
		: function(id) { clearTimeout(id); };

var _Browser_requestAnimationFrame =
	typeof requestAnimationFrame !== 'undefined'
		? requestAnimationFrame
		: function(callback) { return setTimeout(callback, 1000 / 60); };


function _Browser_makeAnimator(model, draw)
{
	draw(model);

	var state = 0;

	function updateIfNeeded()
	{
		state = state === 1
			? 0
			: ( _Browser_requestAnimationFrame(updateIfNeeded), draw(model), 1 );
	}

	return function(nextModel, isSync)
	{
		model = nextModel;

		isSync
			? ( draw(model),
				state === 2 && (state = 1)
				)
			: ( state === 0 && _Browser_requestAnimationFrame(updateIfNeeded),
				state = 2
				);
	};
}



// APPLICATION


function _Browser_application(impl)
{
	var onUrlChange = impl.bz;
	var onUrlRequest = impl.bB;
	var key = function() { key.a(onUrlChange(_Browser_getUrl())); };

	return _Browser_document({
		ap: function(sendToApp)
		{
			key.a = sendToApp;
			_Browser_window.addEventListener('popstate', key);
			_Browser_window.navigator.userAgent.indexOf('Trident') < 0 || _Browser_window.addEventListener('hashchange', key);

			return F2(function(domNode, event)
			{
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
					var curr = _Browser_getUrl();
					var next = $elm$url$Url$fromString(href).a;
					sendToApp(onUrlRequest(
						(next
							&& curr.a4 === next.a4
							&& curr.aG === next.aG
							&& curr.aQ.a === next.aQ.a
						)
							? $elm$browser$Browser$Internal(next)
							: $elm$browser$Browser$External(href)
					));
				}
			});
		},
		bh: function(flags)
		{
			return A3(impl.bh, flags, _Browser_getUrl(), key);
		},
		bj: impl.bj,
		bs: impl.bs,
		bF: impl.bF
	});
}

function _Browser_getUrl()
{
	return $elm$url$Url$fromString(_VirtualDom_doc.location.href).a || _Debug_crash(1);
}

var _Browser_go = F2(function(key, n)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		n && history.go(n);
		key();
	}));
});

var _Browser_pushUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.pushState({}, '', url);
		key();
	}));
});

var _Browser_replaceUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.replaceState({}, '', url);
		key();
	}));
});



// GLOBAL EVENTS


var _Browser_fakeNode = { addEventListener: function() {}, removeEventListener: function() {} };
var _Browser_doc = typeof document !== 'undefined' ? document : _Browser_fakeNode;
var _Browser_window = typeof window !== 'undefined' ? window : _Browser_fakeNode;

var _Browser_on = F3(function(node, eventName, sendToSelf)
{
	return _Scheduler_spawn(_Scheduler_binding(function(callback)
	{
		function handler(event)	{ _Scheduler_rawSpawn(sendToSelf(event)); }
		node.addEventListener(eventName, handler, _VirtualDom_passiveSupported && { passive: true });
		return function() { node.removeEventListener(eventName, handler); };
	}));
});

var _Browser_decodeEvent = F2(function(decoder, event)
{
	var result = _Json_runHelp(decoder, event);
	return $elm$core$Result$isOk(result) ? $elm$core$Maybe$Just(result.a) : $elm$core$Maybe$Nothing;
});



// PAGE VISIBILITY


function _Browser_visibilityInfo()
{
	return (typeof _VirtualDom_doc.hidden !== 'undefined')
		? { bq: 'hidden', bn: 'visibilitychange' }
		:
	(typeof _VirtualDom_doc.mozHidden !== 'undefined')
		? { bq: 'mozHidden', bn: 'mozvisibilitychange' }
		:
	(typeof _VirtualDom_doc.msHidden !== 'undefined')
		? { bq: 'msHidden', bn: 'msvisibilitychange' }
		:
	(typeof _VirtualDom_doc.webkitHidden !== 'undefined')
		? { bq: 'webkitHidden', bn: 'webkitvisibilitychange' }
		: { bq: 'hidden', bn: 'visibilitychange' };
}



// ANIMATION FRAMES


function _Browser_rAF()
{
	return _Scheduler_binding(function(callback)
	{
		var id = _Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(Date.now()));
		});

		return function() {
			_Browser_cancelAnimationFrame(id);
		};
	});
}


function _Browser_now()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(Date.now()));
	});
}



// DOM STUFF


function _Browser_withNode(id, doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			var node = document.getElementById(id);
			callback(node
				? _Scheduler_succeed(doStuff(node))
				: _Scheduler_fail($elm$browser$Browser$Dom$NotFound(id))
			);
		});
	});
}


function _Browser_withWindow(doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(doStuff()));
		});
	});
}


// FOCUS and BLUR


var _Browser_call = F2(function(functionName, id)
{
	return _Browser_withNode(id, function(node) {
		node[functionName]();
		return _Utils_Tuple0;
	});
});



// WINDOW VIEWPORT


function _Browser_getViewport()
{
	return {
		aS: _Browser_getScene(),
		a5: {
			aB: _Browser_window.pageXOffset,
			aC: _Browser_window.pageYOffset,
			aT: _Browser_doc.documentElement.clientWidth,
			aV: _Browser_doc.documentElement.clientHeight
		}
	};
}

function _Browser_getScene()
{
	var body = _Browser_doc.body;
	var elem = _Browser_doc.documentElement;
	return {
		aT: Math.max(body.scrollWidth, body.offsetWidth, elem.scrollWidth, elem.offsetWidth, elem.clientWidth),
		aV: Math.max(body.scrollHeight, body.offsetHeight, elem.scrollHeight, elem.offsetHeight, elem.clientHeight)
	};
}

var _Browser_setViewport = F2(function(x, y)
{
	return _Browser_withWindow(function()
	{
		_Browser_window.scroll(x, y);
		return _Utils_Tuple0;
	});
});



// ELEMENT VIEWPORT


function _Browser_getViewportOf(id)
{
	return _Browser_withNode(id, function(node)
	{
		return {
			aS: {
				aT: node.scrollWidth,
				aV: node.scrollHeight
			},
			a5: {
				aB: node.scrollLeft,
				aC: node.scrollTop,
				aT: node.clientWidth,
				aV: node.clientHeight
			}
		};
	});
}


var _Browser_setViewportOf = F3(function(id, x, y)
{
	return _Browser_withNode(id, function(node)
	{
		node.scrollLeft = x;
		node.scrollTop = y;
		return _Utils_Tuple0;
	});
});



// ELEMENT


function _Browser_getElement(id)
{
	return _Browser_withNode(id, function(node)
	{
		var rect = node.getBoundingClientRect();
		var x = _Browser_window.pageXOffset;
		var y = _Browser_window.pageYOffset;
		return {
			aS: _Browser_getScene(),
			a5: {
				aB: x,
				aC: y,
				aT: _Browser_doc.documentElement.clientWidth,
				aV: _Browser_doc.documentElement.clientHeight
			},
			bt: {
				aB: x + rect.left,
				aC: y + rect.top,
				aT: rect.width,
				aV: rect.height
			}
		};
	});
}



// LOAD and RELOAD


function _Browser_reload(skipCache)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		_VirtualDom_doc.location.reload(skipCache);
	}));
}

function _Browser_load(url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		try
		{
			_Browser_window.location = url;
		}
		catch(err)
		{
			// Only Firefox can throw a NS_ERROR_MALFORMED_URI exception here.
			// Other browsers reload the page, so let's be consistent about that.
			_VirtualDom_doc.location.reload(false);
		}
	}));
}



// DECODER

var _File_decoder = _Json_decodePrim(function(value) {
	// NOTE: checks if `File` exists in case this is run on node
	return (typeof File !== 'undefined' && value instanceof File)
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a FILE', value);
});


// METADATA

function _File_name(file) { return file.name; }
function _File_mime(file) { return file.type; }
function _File_size(file) { return file.size; }

function _File_lastModified(file)
{
	return $elm$time$Time$millisToPosix(file.lastModified);
}


// DOWNLOAD

var _File_downloadNode;

function _File_getDownloadNode()
{
	return _File_downloadNode || (_File_downloadNode = document.createElement('a'));
}

var _File_download = F3(function(name, mime, content)
{
	return _Scheduler_binding(function(callback)
	{
		var blob = new Blob([content], {type: mime});

		// for IE10+
		if (navigator.msSaveOrOpenBlob)
		{
			navigator.msSaveOrOpenBlob(blob, name);
			return;
		}

		// for HTML5
		var node = _File_getDownloadNode();
		var objectUrl = URL.createObjectURL(blob);
		node.href = objectUrl;
		node.download = name;
		_File_click(node);
		URL.revokeObjectURL(objectUrl);
	});
});

function _File_downloadUrl(href)
{
	return _Scheduler_binding(function(callback)
	{
		var node = _File_getDownloadNode();
		node.href = href;
		node.download = '';
		node.origin === location.origin || (node.target = '_blank');
		_File_click(node);
	});
}


// IE COMPATIBILITY

function _File_makeBytesSafeForInternetExplorer(bytes)
{
	// only needed by IE10 and IE11 to fix https://github.com/elm/file/issues/10
	// all other browsers can just run `new Blob([bytes])` directly with no problem
	//
	return new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
}

function _File_click(node)
{
	// only needed by IE10 and IE11 to fix https://github.com/elm/file/issues/11
	// all other browsers have MouseEvent and do not need this conditional stuff
	//
	if (typeof MouseEvent === 'function')
	{
		node.dispatchEvent(new MouseEvent('click'));
	}
	else
	{
		var event = document.createEvent('MouseEvents');
		event.initMouseEvent('click', true, true, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);
		document.body.appendChild(node);
		node.dispatchEvent(event);
		document.body.removeChild(node);
	}
}


// UPLOAD

var _File_node;

function _File_uploadOne(mimes)
{
	return _Scheduler_binding(function(callback)
	{
		_File_node = document.createElement('input');
		_File_node.type = 'file';
		_File_node.accept = A2($elm$core$String$join, ',', mimes);
		_File_node.addEventListener('change', function(event)
		{
			callback(_Scheduler_succeed(event.target.files[0]));
		});
		_File_click(_File_node);
	});
}

function _File_uploadOneOrMore(mimes)
{
	return _Scheduler_binding(function(callback)
	{
		_File_node = document.createElement('input');
		_File_node.type = 'file';
		_File_node.multiple = true;
		_File_node.accept = A2($elm$core$String$join, ',', mimes);
		_File_node.addEventListener('change', function(event)
		{
			var elmFiles = _List_fromArray(event.target.files);
			callback(_Scheduler_succeed(_Utils_Tuple2(elmFiles.a, elmFiles.b)));
		});
		_File_click(_File_node);
	});
}


// CONTENT

function _File_toString(blob)
{
	return _Scheduler_binding(function(callback)
	{
		var reader = new FileReader();
		reader.addEventListener('loadend', function() {
			callback(_Scheduler_succeed(reader.result));
		});
		reader.readAsText(blob);
		return function() { reader.abort(); };
	});
}

function _File_toBytes(blob)
{
	return _Scheduler_binding(function(callback)
	{
		var reader = new FileReader();
		reader.addEventListener('loadend', function() {
			callback(_Scheduler_succeed(new DataView(reader.result)));
		});
		reader.readAsArrayBuffer(blob);
		return function() { reader.abort(); };
	});
}

function _File_toUrl(blob)
{
	return _Scheduler_binding(function(callback)
	{
		var reader = new FileReader();
		reader.addEventListener('loadend', function() {
			callback(_Scheduler_succeed(reader.result));
		});
		reader.readAsDataURL(blob);
		return function() { reader.abort(); };
	});
}

var $elm$core$List$cons = _List_cons;
var $elm$core$Dict$foldr = F3(
	function (func, acc, t) {
		foldr:
		while (true) {
			if (t.$ === -2) {
				return acc;
			} else {
				var key = t.b;
				var value = t.c;
				var left = t.d;
				var right = t.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldr, func, acc, right)),
					$temp$t = left;
				func = $temp$func;
				acc = $temp$acc;
				t = $temp$t;
				continue foldr;
			}
		}
	});
var $elm$core$Dict$keys = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, keyList) {
				return A2($elm$core$List$cons, key, keyList);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Set$toList = function (_v0) {
	var dict = _v0;
	return $elm$core$Dict$keys(dict);
};
var $elm$core$Dict$toList = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, list) {
				return A2(
					$elm$core$List$cons,
					_Utils_Tuple2(key, value),
					list);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Elm$JsArray$foldr = _JsArray_foldr;
var $elm$core$Array$foldr = F3(
	function (func, baseCase, _v0) {
		var tree = _v0.c;
		var tail = _v0.d;
		var helper = F2(
			function (node, acc) {
				if (!node.$) {
					var subTree = node.a;
					return A3($elm$core$Elm$JsArray$foldr, helper, acc, subTree);
				} else {
					var values = node.a;
					return A3($elm$core$Elm$JsArray$foldr, func, acc, values);
				}
			});
		return A3(
			$elm$core$Elm$JsArray$foldr,
			helper,
			A3($elm$core$Elm$JsArray$foldr, func, baseCase, tail),
			tree);
	});
var $elm$core$Array$toList = function (array) {
	return A3($elm$core$Array$foldr, $elm$core$List$cons, _List_Nil, array);
};
var $elm$core$Basics$EQ = 1;
var $elm$core$Basics$GT = 2;
var $elm$core$Basics$LT = 0;
var $elm$time$Time$Name = function (a) {
	return {$: 0, a: a};
};
var $elm$time$Time$Offset = function (a) {
	return {$: 1, a: a};
};
var $elm$time$Time$Zone = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$time$Time$customZone = $elm$time$Time$Zone;
var $elm$core$Basics$identity = function (x) {
	return x;
};
var $elm$time$Time$Posix = $elm$core$Basics$identity;
var $elm$time$Time$millisToPosix = $elm$core$Basics$identity;
var $elm$time$Time$now = _Time_now($elm$time$Time$millisToPosix);
var $elm$time$Time$here = _Time_here(0);
var $elm$core$Result$Ok = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Result$Err = function (a) {
	return {$: 1, a: a};
};
var $elm$core$Basics$True = 0;
var $elm$core$Basics$False = 1;
var $elm$core$Result$isOk = function (result) {
	if (!result.$) {
		return true;
	} else {
		return false;
	}
};
var $elm$json$Json$Decode$Field = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$json$Json$Decode$Index = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $elm$json$Json$Decode$OneOf = function (a) {
	return {$: 2, a: a};
};
var $elm$json$Json$Decode$Failure = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $elm$core$List$foldl = F3(
	function (func, acc, list) {
		foldl:
		while (true) {
			if (!list.b) {
				return acc;
			} else {
				var x = list.a;
				var xs = list.b;
				var $temp$func = func,
					$temp$acc = A2(func, x, acc),
					$temp$list = xs;
				func = $temp$func;
				acc = $temp$acc;
				list = $temp$list;
				continue foldl;
			}
		}
	});
var $elm$core$List$reverse = function (list) {
	return A3($elm$core$List$foldl, $elm$core$List$cons, _List_Nil, list);
};
var $elm$core$Basics$le = _Utils_le;
var $elm$core$Basics$sub = _Basics_sub;
var $elm$core$Elm$JsArray$empty = _JsArray_empty;
var $elm$core$Basics$ceiling = _Basics_ceiling;
var $elm$core$Basics$fdiv = _Basics_fdiv;
var $elm$core$Basics$logBase = F2(
	function (base, number) {
		return _Basics_log(number) / _Basics_log(base);
	});
var $elm$core$Basics$toFloat = _Basics_toFloat;
var $elm$core$Array$branchFactor = 32;
var $elm$core$Array$shiftStep = $elm$core$Basics$ceiling(
	A2($elm$core$Basics$logBase, 2, $elm$core$Array$branchFactor));
var $elm$core$Array$Array_elm_builtin = F4(
	function (a, b, c, d) {
		return {$: 0, a: a, b: b, c: c, d: d};
	});
var $elm$core$Array$empty = A4($elm$core$Array$Array_elm_builtin, 0, $elm$core$Array$shiftStep, $elm$core$Elm$JsArray$empty, $elm$core$Elm$JsArray$empty);
var $elm$core$Elm$JsArray$initialize = _JsArray_initialize;
var $elm$core$Basics$remainderBy = _Basics_remainderBy;
var $elm$core$Basics$lt = _Utils_lt;
var $elm$core$Basics$apL = F2(
	function (f, x) {
		return f(x);
	});
var $elm$core$Array$Leaf = function (a) {
	return {$: 1, a: a};
};
var $elm$core$Basics$idiv = _Basics_idiv;
var $elm$core$Basics$eq = _Utils_equal;
var $elm$core$Basics$add = _Basics_add;
var $elm$core$Basics$apR = F2(
	function (x, f) {
		return f(x);
	});
var $elm$core$Basics$gt = _Utils_gt;
var $elm$core$Basics$max = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) > 0) ? x : y;
	});
var $elm$core$Basics$mul = _Basics_mul;
var $elm$core$Basics$floor = _Basics_floor;
var $elm$core$Elm$JsArray$length = _JsArray_length;
var $elm$core$Tuple$first = function (_v0) {
	var x = _v0.a;
	return x;
};
var $elm$core$Array$SubTree = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Elm$JsArray$initializeFromList = _JsArray_initializeFromList;
var $elm$core$Array$compressNodes = F2(
	function (nodes, acc) {
		compressNodes:
		while (true) {
			var _v0 = A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodes);
			var node = _v0.a;
			var remainingNodes = _v0.b;
			var newAcc = A2(
				$elm$core$List$cons,
				$elm$core$Array$SubTree(node),
				acc);
			if (!remainingNodes.b) {
				return $elm$core$List$reverse(newAcc);
			} else {
				var $temp$nodes = remainingNodes,
					$temp$acc = newAcc;
				nodes = $temp$nodes;
				acc = $temp$acc;
				continue compressNodes;
			}
		}
	});
var $elm$core$Array$treeFromBuilder = F2(
	function (nodeList, nodeListSize) {
		treeFromBuilder:
		while (true) {
			var newNodeSize = $elm$core$Basics$ceiling(nodeListSize / $elm$core$Array$branchFactor);
			if (newNodeSize === 1) {
				return A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodeList).a;
			} else {
				var $temp$nodeList = A2($elm$core$Array$compressNodes, nodeList, _List_Nil),
					$temp$nodeListSize = newNodeSize;
				nodeList = $temp$nodeList;
				nodeListSize = $temp$nodeListSize;
				continue treeFromBuilder;
			}
		}
	});
var $elm$core$Array$builderToArray = F2(
	function (reverseNodeList, builder) {
		if (!builder.c) {
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.e),
				$elm$core$Array$shiftStep,
				$elm$core$Elm$JsArray$empty,
				builder.e);
		} else {
			var correctNodeList = reverseNodeList ? $elm$core$List$reverse(builder.f) : builder.f;
			var treeLen = builder.c * $elm$core$Array$branchFactor;
			var depth = $elm$core$Basics$floor(
				A2($elm$core$Basics$logBase, $elm$core$Array$branchFactor, treeLen - 1));
			var tree = A2($elm$core$Array$treeFromBuilder, correctNodeList, builder.c);
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.e) + treeLen,
				A2($elm$core$Basics$max, 5, depth * $elm$core$Array$shiftStep),
				tree,
				builder.e);
		}
	});
var $elm$core$Array$initializeHelp = F5(
	function (fn, fromIndex, len, nodeList, tail) {
		initializeHelp:
		while (true) {
			if (fromIndex < 0) {
				return A2(
					$elm$core$Array$builderToArray,
					false,
					{e: tail, f: nodeList, c: (len / $elm$core$Array$branchFactor) | 0});
			} else {
				var leaf = $elm$core$Array$Leaf(
					A3($elm$core$Elm$JsArray$initialize, $elm$core$Array$branchFactor, fromIndex, fn));
				var $temp$fn = fn,
					$temp$fromIndex = fromIndex - $elm$core$Array$branchFactor,
					$temp$len = len,
					$temp$nodeList = A2($elm$core$List$cons, leaf, nodeList),
					$temp$tail = tail;
				fn = $temp$fn;
				fromIndex = $temp$fromIndex;
				len = $temp$len;
				nodeList = $temp$nodeList;
				tail = $temp$tail;
				continue initializeHelp;
			}
		}
	});
var $elm$core$Array$initialize = F2(
	function (len, fn) {
		if (len <= 0) {
			return $elm$core$Array$empty;
		} else {
			var tailLen = len % $elm$core$Array$branchFactor;
			var initialFromIndex = (len - tailLen) - $elm$core$Array$branchFactor;
			var tail = A3($elm$core$Elm$JsArray$initialize, tailLen, len - tailLen, fn);
			return A5($elm$core$Array$initializeHelp, fn, initialFromIndex, len, _List_Nil, tail);
		}
	});
var $elm$core$Maybe$Just = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Maybe$Nothing = {$: 1};
var $elm$core$String$all = _String_all;
var $elm$core$Basics$and = _Basics_and;
var $elm$core$String$join = F2(
	function (sep, chunks) {
		return A2(
			_String_join,
			sep,
			_List_toArray(chunks));
	});
var $elm$core$Basics$append = _Utils_append;
var $elm$json$Json$Encode$encode = _Json_encode;
var $elm$core$String$split = F2(
	function (sep, string) {
		return _List_fromArray(
			A2(_String_split, sep, string));
	});
var $elm$json$Json$Decode$indent = function (str) {
	return A2(
		$elm$core$String$join,
		'\u000A    ',
		A2($elm$core$String$split, '\u000A', str));
};
var $elm$core$List$length = function (xs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, i) {
				return i + 1;
			}),
		0,
		xs);
};
var $elm$core$String$uncons = _String_uncons;
var $elm$core$String$fromInt = _String_fromNumber;
var $elm$core$Basics$or = _Basics_or;
var $elm$core$Char$toCode = _Char_toCode;
var $elm$core$Char$isLower = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (97 <= code) && (code <= 122);
};
var $elm$core$Char$isUpper = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 90) && (65 <= code);
};
var $elm$core$Char$isAlpha = function (_char) {
	return $elm$core$Char$isLower(_char) || $elm$core$Char$isUpper(_char);
};
var $elm$core$List$map2 = _List_map2;
var $elm$core$List$rangeHelp = F3(
	function (lo, hi, list) {
		rangeHelp:
		while (true) {
			if (_Utils_cmp(lo, hi) < 1) {
				var $temp$lo = lo,
					$temp$hi = hi - 1,
					$temp$list = A2($elm$core$List$cons, hi, list);
				lo = $temp$lo;
				hi = $temp$hi;
				list = $temp$list;
				continue rangeHelp;
			} else {
				return list;
			}
		}
	});
var $elm$core$List$range = F2(
	function (lo, hi) {
		return A3($elm$core$List$rangeHelp, lo, hi, _List_Nil);
	});
var $elm$core$List$indexedMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$map2,
			f,
			A2(
				$elm$core$List$range,
				0,
				$elm$core$List$length(xs) - 1),
			xs);
	});
var $elm$core$Char$isDigit = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 57) && (48 <= code);
};
var $elm$core$Char$isAlphaNum = function (_char) {
	return $elm$core$Char$isLower(_char) || ($elm$core$Char$isUpper(_char) || $elm$core$Char$isDigit(_char));
};
var $elm$json$Json$Decode$errorOneOf = F2(
	function (i, error) {
		return '\u000A\u000A(' + ($elm$core$String$fromInt(i + 1) + (') ' + $elm$json$Json$Decode$indent(
			$elm$json$Json$Decode$errorToString(error))));
	});
var $elm$json$Json$Decode$errorToString = function (error) {
	return A2($elm$json$Json$Decode$errorToStringHelp, error, _List_Nil);
};
var $elm$json$Json$Decode$errorToStringHelp = F2(
	function (error, context) {
		errorToStringHelp:
		while (true) {
			switch (error.$) {
				case 0:
					var f = error.a;
					var err = error.b;
					var isSimple = function () {
						var _v1 = $elm$core$String$uncons(f);
						if (_v1.$ === 1) {
							return false;
						} else {
							var _v2 = _v1.a;
							var _char = _v2.a;
							var rest = _v2.b;
							return $elm$core$Char$isAlpha(_char) && A2($elm$core$String$all, $elm$core$Char$isAlphaNum, rest);
						}
					}();
					var fieldName = isSimple ? ('.' + f) : ('[\u0027' + (f + '\u0027]'));
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, fieldName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 1:
					var i = error.a;
					var err = error.b;
					var indexName = '[' + ($elm$core$String$fromInt(i) + ']');
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, indexName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 2:
					var errors = error.a;
					if (!errors.b) {
						return 'Ran into a Json.Decode.oneOf with no possibilities' + function () {
							if (!context.b) {
								return '!';
							} else {
								return ' at json' + A2(
									$elm$core$String$join,
									'',
									$elm$core$List$reverse(context));
							}
						}();
					} else {
						if (!errors.b.b) {
							var err = errors.a;
							var $temp$error = err,
								$temp$context = context;
							error = $temp$error;
							context = $temp$context;
							continue errorToStringHelp;
						} else {
							var starter = function () {
								if (!context.b) {
									return 'Json.Decode.oneOf';
								} else {
									return 'The Json.Decode.oneOf at json' + A2(
										$elm$core$String$join,
										'',
										$elm$core$List$reverse(context));
								}
							}();
							var introduction = starter + (' failed in the following ' + ($elm$core$String$fromInt(
								$elm$core$List$length(errors)) + ' ways:'));
							return A2(
								$elm$core$String$join,
								'\u000A\u000A',
								A2(
									$elm$core$List$cons,
									introduction,
									A2($elm$core$List$indexedMap, $elm$json$Json$Decode$errorOneOf, errors)));
						}
					}
				default:
					var msg = error.a;
					var json = error.b;
					var introduction = function () {
						if (!context.b) {
							return 'Problem with the given value:\u000A\u000A';
						} else {
							return 'Problem with the value at json' + (A2(
								$elm$core$String$join,
								'',
								$elm$core$List$reverse(context)) + ':\u000A\u000A    ');
						}
					}();
					return introduction + ($elm$json$Json$Decode$indent(
						A2($elm$json$Json$Encode$encode, 4, json)) + ('\u000A\u000A' + msg));
			}
		}
	});
var $elm$core$Platform$Cmd$batch = _Platform_batch;
var $author$project$Main$GotNow = function (a) {
	return {$: 2, a: a};
};
var $author$project$Main$System = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Task$andThen = _Scheduler_andThen;
var $elm$core$Task$succeed = _Scheduler_succeed;
var $elm$core$Task$map = F2(
	function (func, taskA) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return $elm$core$Task$succeed(
					func(a));
			},
			taskA);
	});
var $elm$core$Task$Perform = $elm$core$Basics$identity;
var $elm$core$Task$init = $elm$core$Task$succeed(0);
var $elm$core$List$foldrHelper = F4(
	function (fn, acc, ctr, ls) {
		if (!ls.b) {
			return acc;
		} else {
			var a = ls.a;
			var r1 = ls.b;
			if (!r1.b) {
				return A2(fn, a, acc);
			} else {
				var b = r1.a;
				var r2 = r1.b;
				if (!r2.b) {
					return A2(
						fn,
						a,
						A2(fn, b, acc));
				} else {
					var c = r2.a;
					var r3 = r2.b;
					if (!r3.b) {
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(fn, c, acc)));
					} else {
						var d = r3.a;
						var r4 = r3.b;
						var res = (ctr > 500) ? A3(
							$elm$core$List$foldl,
							fn,
							acc,
							$elm$core$List$reverse(r4)) : A4($elm$core$List$foldrHelper, fn, acc, ctr + 1, r4);
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(
									fn,
									c,
									A2(fn, d, res))));
					}
				}
			}
		}
	});
var $elm$core$List$foldr = F3(
	function (fn, acc, ls) {
		return A4($elm$core$List$foldrHelper, fn, acc, 0, ls);
	});
var $elm$core$List$map = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, acc) {
					return A2(
						$elm$core$List$cons,
						f(x),
						acc);
				}),
			_List_Nil,
			xs);
	});
var $elm$core$Task$map2 = F3(
	function (func, taskA, taskB) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return A2(
					$elm$core$Task$andThen,
					function (b) {
						return $elm$core$Task$succeed(
							A2(func, a, b));
					},
					taskB);
			},
			taskA);
	});
var $elm$core$Task$sequence = function (tasks) {
	return A3(
		$elm$core$List$foldr,
		$elm$core$Task$map2($elm$core$List$cons),
		$elm$core$Task$succeed(_List_Nil),
		tasks);
};
var $elm$core$Platform$sendToApp = _Platform_sendToApp;
var $elm$core$Task$spawnCmd = F2(
	function (router, _v0) {
		var task = _v0;
		return _Scheduler_spawn(
			A2(
				$elm$core$Task$andThen,
				$elm$core$Platform$sendToApp(router),
				task));
	});
var $elm$core$Task$onEffects = F3(
	function (router, commands, state) {
		return A2(
			$elm$core$Task$map,
			function (_v0) {
				return 0;
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Task$spawnCmd(router),
					commands)));
	});
var $elm$core$Task$onSelfMsg = F3(
	function (_v0, _v1, _v2) {
		return $elm$core$Task$succeed(0);
	});
var $elm$core$Task$cmdMap = F2(
	function (tagger, _v0) {
		var task = _v0;
		return A2($elm$core$Task$map, tagger, task);
	});
_Platform_effectManagers['Task'] = _Platform_createManager($elm$core$Task$init, $elm$core$Task$onEffects, $elm$core$Task$onSelfMsg, $elm$core$Task$cmdMap);
var $elm$core$Task$command = _Platform_leaf('Task');
var $elm$core$Task$perform = F2(
	function (toMessage, task) {
		return $elm$core$Task$command(
			A2($elm$core$Task$map, toMessage, task));
	});
var $elm$core$Basics$composeR = F3(
	function (f, g, x) {
		return g(
			f(x));
	});
var $elm$json$Json$Decode$decodeValue = _Json_run;
var $elm$json$Json$Decode$map = _Json_map1;
var $elm$json$Json$Decode$list = _Json_decodeList;
var $elm$json$Json$Decode$map3 = _Json_map3;
var $elm$json$Json$Decode$field = _Json_decodeField;
var $elm$json$Json$Decode$oneOf = _Json_oneOf;
var $elm$json$Json$Decode$value = _Json_decodeValue;
var $elm$json$Json$Decode$string = _Json_decodeString;
var $elm$json$Json$Decode$succeed = _Json_succeed;
var $elm$core$Result$toMaybe = function (result) {
	if (!result.$) {
		var v = result.a;
		return $elm$core$Maybe$Just(v);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$json$Json$Decode$null = _Json_decodeNull;
var $elm$json$Json$Decode$nullable = function (decoder) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				$elm$json$Json$Decode$null($elm$core$Maybe$Nothing),
				A2($elm$json$Json$Decode$map, $elm$core$Maybe$Just, decoder)
			]));
};
var $elm$core$List$maybeCons = F3(
	function (f, mx, xs) {
		var _v0 = f(mx);
		if (!_v0.$) {
			var x = _v0.a;
			return A2($elm$core$List$cons, x, xs);
		} else {
			return xs;
		}
	});
var $elm$core$List$filterMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			$elm$core$List$maybeCons(f),
			_List_Nil,
			xs);
	});
var $author$project$Main$ParsedFlags = F3(
	function (surveys, settings, storageError) {
		return {a: surveys, g: settings, D: storageError};
	});
var $elm$core$Maybe$withDefault = F2(
	function (_default, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return value;
		} else {
			return _default;
		}
	});
var $author$project$Types$Dark = 1;
var $author$project$Types$Large = 2;
var $author$project$Types$Light = 0;
var $author$project$Types$Small = 0;
var $author$project$Types$Medium = 1;
var $author$project$Types$JsonOnly = 2;
var $author$project$Types$Settings = F3(
	function (theme, fontSize, defaultExportMode) {
		return {bl: theme, bu: fontSize, Y: defaultExportMode};
	});
var $author$project$Types$FullPrompt = 1;
var $author$project$Types$CompactPrompt = 0;
var $author$project$Types$defaultSettings = {bl: 0, bu: 1, Y: 0};
var $author$project$Codec$decodeSettings = function () {
	var exportDec = A2(
		$elm$json$Json$Decode$map,
		function (s) {
			switch (s) {
				case 'full_prompt':
					return 1;
				case 'json_only':
					return 2;
				default:
					return 0;
			}
		},
		$elm$json$Json$Decode$string);
	var themeDec = A2(
		$elm$json$Json$Decode$map,
		function (s) {
			return (s === 'dark') ? 1 : 0;
		},
		$elm$json$Json$Decode$string);
	var fontDec = A2(
		$elm$json$Json$Decode$map,
		function (s) {
			switch (s) {
				case 'small':
					return 0;
				case 'large':
					return 2;
				default:
					return 1;
			}
		},
		$elm$json$Json$Decode$string);
	return A4(
		$elm$json$Json$Decode$map3,
		$author$project$Types$Settings,
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'theme', themeDec),
					$elm$json$Json$Decode$succeed($author$project$Types$defaultSettings.bl)
				])),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'fontSize', fontDec),
					$elm$json$Json$Decode$succeed($author$project$Types$defaultSettings.bu)
				])),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'defaultExportMode', exportDec),
					$elm$json$Json$Decode$succeed($author$project$Types$defaultSettings.Y)
				])));
}();
var $elm$json$Json$Decode$int = _Json_decodeInt;
var $elm$core$Maybe$map = F2(
	function (f, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return $elm$core$Maybe$Just(
				f(value));
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $elm$core$Basics$neq = _Utils_notEqual;
var $elm$json$Json$Decode$fail = _Json_fail;
var $elm$json$Json$Decode$map7 = _Json_map7;
var $author$project$Types$Survey = F7(
	function (id, name, overview, createdAt, updatedAt, schemaVersion, questions) {
		return {d: id, aI: name, bv: overview, bw: createdAt, U: questions, bx: updatedAt, bb: schemaVersion};
	});
var $elm$core$Tuple$second = function (_v0) {
	var y = _v0.b;
	return y;
};
var $elm$json$Json$Decode$andThen = _Json_andThen;
var $elm$core$String$isEmpty = function (string) {
	return string === '';
};
var $elm$json$Json$Decode$map8 = _Json_map8;
var $author$project$Types$Question = F8(
	function (id, category, text, description, format, answer, status, memo) {
		return {d: id, an: memo, r: text, aU: answer, bp: format, aX: status, av: category, ay: description};
	});
var $author$project$Types$Unanswered = 0;
var $elm$core$String$trim = _String_trim;
var $author$project$Types$Boolean = {$: 4};
var $author$project$Types$Numeric = {$: 3};
var $elm$core$String$toLower = _String_toLower;
var $author$project$Types$FreeText = {$: 0};
var $author$project$Types$SingleChoice = function (a) {
	return {$: 1, a: a};
};
var $author$project$Types$MultipleChoice = function (a) {
	return {$: 2, a: a};
};
var $elm$core$List$isEmpty = function (xs) {
	if (!xs.b) {
		return true;
	} else {
		return false;
	}
};
var $author$project$Codec$nonEmptyStringDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (s) {
		return $elm$core$String$isEmpty(
			$elm$core$String$trim(s)) ? $elm$json$Json$Decode$fail('空ではない文字列が必要です。') : $elm$json$Json$Decode$succeed(s);
	},
	$elm$json$Json$Decode$string);
var $author$project$Codec$nonEmptyOptionsDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (opts) {
		return $elm$core$List$isEmpty(opts) ? $elm$json$Json$Decode$fail('選択肢 (options) には1つ以上の項目が必要です。') : $elm$json$Json$Decode$succeed(opts);
	},
	$elm$json$Json$Decode$list($author$project$Codec$nonEmptyStringDecoder));
var $author$project$Codec$decodeFormat = function (fmtType) {
	var _v0 = $elm$core$String$toLower(
		$elm$core$String$trim(fmtType));
	switch (_v0) {
		case 'text':
			return $elm$json$Json$Decode$succeed($author$project$Types$FreeText);
		case 'free_text':
			return $elm$json$Json$Decode$succeed($author$project$Types$FreeText);
		case 'single_choice':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Types$SingleChoice,
				A2($elm$json$Json$Decode$field, 'options', $author$project$Codec$nonEmptyOptionsDecoder));
		case 'multiple_choice':
			return A2(
				$elm$json$Json$Decode$map,
				$author$project$Types$MultipleChoice,
				A2($elm$json$Json$Decode$field, 'options', $author$project$Codec$nonEmptyOptionsDecoder));
		case 'number':
			return $elm$json$Json$Decode$succeed($author$project$Types$Numeric);
		case 'boolean':
			return $elm$json$Json$Decode$succeed($author$project$Types$Boolean);
		default:
			var other = _v0;
			return $elm$json$Json$Decode$fail('未対応の回答形式 (type) です: \u0022' + (other + '\u0022（text / single_choice / multiple_choice / number / boolean のいずれかを指定してください）'));
	}
};
var $author$project$Types$Answered = 1;
var $author$project$Types$Excluded = 2;
var $author$project$Codec$statusDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (s) {
		var _v0 = $elm$core$String$toLower(
			$elm$core$String$trim(s));
		switch (_v0) {
			case 'unanswered':
				return $elm$json$Json$Decode$succeed(0);
			case 'answered':
				return $elm$json$Json$Decode$succeed(1);
			case 'excluded':
				return $elm$json$Json$Decode$succeed(2);
			default:
				var other = _v0;
				return $elm$json$Json$Decode$fail('不正な回答状態 (status) です: ' + other);
		}
	},
	$elm$json$Json$Decode$string);
var $elm$json$Json$Decode$bool = _Json_decodeBool;
var $elm$json$Json$Decode$float = _Json_decodeFloat;
var $author$project$Types$NoAnswer = {$: 0};
var $author$project$Types$BoolAnswer = function (a) {
	return {$: 5, a: a};
};
var $author$project$Types$TextAnswer = function (a) {
	return {$: 1, a: a};
};
var $author$project$Types$NumberAnswer = function (a) {
	return {$: 4, a: a};
};
var $author$project$Types$SingleChoiceAnswer = function (a) {
	return {$: 2, a: a};
};
var $author$project$Types$MultipleChoiceAnswer = function (a) {
	return {$: 3, a: a};
};
var $author$project$Codec$decodeAnswerForFormat = function (fmt) {
	var nullableOrMissing = function (d) {
		return $elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Maybe$withDefault($author$project$Types$NoAnswer),
					A2(
						$elm$json$Json$Decode$field,
						'answer',
						$elm$json$Json$Decode$nullable(d))),
					$elm$json$Json$Decode$succeed($author$project$Types$NoAnswer)
				]));
	};
	switch (fmt.$) {
		case 0:
			return nullableOrMissing(
				A2($elm$json$Json$Decode$map, $author$project$Types$TextAnswer, $elm$json$Json$Decode$string));
		case 1:
			return nullableOrMissing(
				A2($elm$json$Json$Decode$map, $author$project$Types$SingleChoiceAnswer, $elm$json$Json$Decode$string));
		case 2:
			return nullableOrMissing(
				A2(
					$elm$json$Json$Decode$map,
					$author$project$Types$MultipleChoiceAnswer,
					$elm$json$Json$Decode$list($elm$json$Json$Decode$string)));
		case 3:
			return nullableOrMissing(
				A2($elm$json$Json$Decode$map, $author$project$Types$NumberAnswer, $elm$json$Json$Decode$float));
		default:
			return nullableOrMissing(
				A2($elm$json$Json$Decode$map, $author$project$Types$BoolAnswer, $elm$json$Json$Decode$bool));
	}
};
var $author$project$Codec$questionDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (fmt) {
		return A9(
			$elm$json$Json$Decode$map8,
			$author$project$Types$Question,
			A2($elm$json$Json$Decode$field, 'id', $author$project$Codec$nonEmptyStringDecoder),
			$elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2($elm$json$Json$Decode$field, 'category', $elm$json$Json$Decode$string),
						$elm$json$Json$Decode$succeed('全般')
					])),
			A2($elm$json$Json$Decode$field, 'text', $author$project$Codec$nonEmptyStringDecoder),
			$elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2($elm$json$Json$Decode$field, 'description', $elm$json$Json$Decode$string),
						$elm$json$Json$Decode$succeed('')
					])),
			$elm$json$Json$Decode$succeed(fmt),
			$author$project$Codec$decodeAnswerForFormat(fmt),
			$elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2($elm$json$Json$Decode$field, 'status', $author$project$Codec$statusDecoder),
						$elm$json$Json$Decode$succeed(0)
					])),
			$elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2($elm$json$Json$Decode$field, 'memo', $elm$json$Json$Decode$string),
						$elm$json$Json$Decode$succeed('')
					])));
	},
	A2(
		$elm$json$Json$Decode$andThen,
		$author$project$Codec$decodeFormat,
		A2($elm$json$Json$Decode$field, 'type', $elm$json$Json$Decode$string)));
var $author$project$Codec$surveyDecoder = function (maybeFallback) {
	var defaultTime = A2(
		$elm$core$Maybe$withDefault,
		0,
		A2($elm$core$Maybe$map, $elm$core$Tuple$first, maybeFallback));
	var defaultId = A2(
		$elm$core$Maybe$withDefault,
		'',
		A2($elm$core$Maybe$map, $elm$core$Tuple$second, maybeFallback));
	return A2(
		$elm$json$Json$Decode$andThen,
		function (version) {
			return (version !== '1.0') ? $elm$json$Json$Decode$fail('未対応のデータ形式バージョンです: \u0022' + (version + '\u0022（対応バージョン: \u00221.0\u0022）')) : A8(
				$elm$json$Json$Decode$map7,
				$author$project$Types$Survey,
				A2(
					$elm$json$Json$Decode$map,
					function (parsedId) {
						return $elm$core$String$isEmpty(parsedId) ? defaultId : parsedId;
					},
					$elm$json$Json$Decode$oneOf(
						_List_fromArray(
							[
								A2($elm$json$Json$Decode$field, 'id', $author$project$Codec$nonEmptyStringDecoder),
								$elm$json$Json$Decode$succeed(defaultId)
							]))),
				$elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							A2($elm$json$Json$Decode$field, 'name', $author$project$Codec$nonEmptyStringDecoder),
							$elm$json$Json$Decode$succeed('無題の質問集')
						])),
				$elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							A2($elm$json$Json$Decode$field, 'overview', $elm$json$Json$Decode$string),
							$elm$json$Json$Decode$succeed('')
						])),
				$elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							A2($elm$json$Json$Decode$field, 'createdAt', $elm$json$Json$Decode$int),
							$elm$json$Json$Decode$succeed(defaultTime)
						])),
				$elm$json$Json$Decode$oneOf(
					_List_fromArray(
						[
							A2($elm$json$Json$Decode$field, 'updatedAt', $elm$json$Json$Decode$int),
							$elm$json$Json$Decode$succeed(defaultTime)
						])),
				$elm$json$Json$Decode$succeed(version),
				A2(
					$elm$json$Json$Decode$field,
					'questions',
					$elm$json$Json$Decode$list($author$project$Codec$questionDecoder)));
		},
		A2($elm$json$Json$Decode$field, 'schemaVersion', $elm$json$Json$Decode$string));
};
var $author$project$Codec$decodeStoredSurvey = $author$project$Codec$surveyDecoder($elm$core$Maybe$Nothing);
var $author$project$Main$flagsDecoder = function () {
	var settingsDecoder = A2(
		$elm$json$Json$Decode$map,
		$elm$core$Maybe$withDefault($author$project$Types$defaultSettings),
		$elm$json$Json$Decode$nullable($author$project$Codec$decodeSettings));
	var surveysDecoder = A2(
		$elm$json$Json$Decode$map,
		$elm$core$List$filterMap(
			A2(
				$elm$core$Basics$composeR,
				$elm$json$Json$Decode$decodeValue($author$project$Codec$decodeStoredSurvey),
				$elm$core$Result$toMaybe)),
		$elm$json$Json$Decode$list($elm$json$Json$Decode$value));
	return A4(
		$elm$json$Json$Decode$map3,
		$author$project$Main$ParsedFlags,
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'surveys', surveysDecoder),
					$elm$json$Json$Decode$succeed(_List_Nil)
				])),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'settings', settingsDecoder),
					$elm$json$Json$Decode$succeed($author$project$Types$defaultSettings)
				])),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$field,
					'storageError',
					$elm$json$Json$Decode$nullable($elm$json$Json$Decode$string)),
					$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
				])));
}();
var $author$project$Main$parseFlags = function (flagsValue) {
	var _v0 = A2($elm$json$Json$Decode$decodeValue, $author$project$Main$flagsDecoder, flagsValue);
	if (!_v0.$) {
		var decoded = _v0.a;
		return decoded;
	} else {
		return {a: _List_Nil, g: $author$project$Types$defaultSettings, D: $elm$core$Maybe$Nothing};
	}
};
var $author$project$Main$GotTimeZone = function (a) {
	return {$: 1, a: a};
};
var $elm$time$Time$utc = A2($elm$time$Time$Zone, 0, _List_Nil);
var $author$project$Types$HomePage = {$: 0};
var $author$project$View$Answer$NotEditing = {$: 0};
var $author$project$View$Home$NotRenaming = {$: 0};
var $author$project$View$Answer$NumberDraft = function (a) {
	return {$: 0, a: a};
};
var $author$project$View$Home$NoDeleteTarget = {$: 0};
var $author$project$Main$buildInitialModel = function (parsed) {
	return {
		o: $author$project$Types$HomePage,
		af: $elm$time$Time$utc,
		A: $elm$core$Maybe$Nothing,
		C: $elm$core$Maybe$Nothing,
		a: parsed.a,
		t: $author$project$View$Home$NotRenaming,
		g: parsed.g,
		al: 0,
		am: 0,
		G: 0,
		u: '',
		n: {r: '', y: $elm$core$Maybe$Nothing},
		h: $author$project$View$Answer$NumberDraft(''),
		D: parsed.D,
		P: $author$project$View$Home$NoDeleteTarget,
		j: $author$project$View$Answer$NotEditing,
		X: false,
		Z: false
	};
};
var $author$project$Main$init = function (flagsValue) {
	var parsed = $author$project$Main$parseFlags(flagsValue);
	return _Utils_Tuple2(
		$author$project$Main$buildInitialModel(parsed),
		$elm$core$Platform$Cmd$batch(
			_List_fromArray(
				[
					A2(
					$elm$core$Task$perform,
					A2($elm$core$Basics$composeR, $author$project$Main$GotTimeZone, $author$project$Main$System),
					$elm$time$Time$here),
					A2(
					$elm$core$Task$perform,
					A2($elm$core$Basics$composeR, $author$project$Main$GotNow, $author$project$Main$System),
					$elm$time$Time$now)
				])));
};
var $author$project$Main$Ui = function (a) {
	return {$: 2, a: a};
};
var $elm$json$Json$Decode$map2 = _Json_map2;
var $elm$virtual_dom$VirtualDom$toHandlerInt = function (handler) {
	switch (handler.$) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		default:
			return 3;
	}
};
var $elm$virtual_dom$VirtualDom$map = _VirtualDom_map;
var $elm$html$Html$map = $elm$virtual_dom$VirtualDom$map;
var $elm$html$Html$div = _VirtualDom_node('div');
var $elm$core$Basics$not = _Basics_not;
var $elm$json$Json$Encode$string = _Json_wrap;
var $elm$html$Html$Attributes$stringProperty = F2(
	function (key, string) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$string(string));
	});
var $elm$html$Html$Attributes$class = $elm$html$Html$Attributes$stringProperty('className');
var $elm$virtual_dom$VirtualDom$text = _VirtualDom_text;
var $elm$html$Html$text = $elm$virtual_dom$VirtualDom$text;
var $author$project$View$Common$viewIf = F2(
	function (condition, content) {
		return condition ? content : $elm$html$Html$text('');
	});
var $elm$virtual_dom$VirtualDom$attribute = F2(
	function (key, value) {
		return A2(
			_VirtualDom_attribute,
			_VirtualDom_noOnOrFormAction(key),
			_VirtualDom_noJavaScriptOrHtmlUri(value));
	});
var $elm$html$Html$Attributes$attribute = $elm$virtual_dom$VirtualDom$attribute;
var $elm$html$Html$header = _VirtualDom_node('header');
var $elm$html$Html$button = _VirtualDom_node('button');
var $elm$virtual_dom$VirtualDom$on = _VirtualDom_on;
var $elm$virtual_dom$VirtualDom$Normal = function (a) {
	return {$: 0, a: a};
};
var $elm$html$Html$Events$on = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$Normal(decoder));
	});
var $elm$html$Html$Events$onClick = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'click',
		$elm$json$Json$Decode$succeed(msg));
};
var $author$project$View$NavigateTo = function (a) {
	return {$: 0, a: a};
};
var $author$project$View$viewBrandButton = A2(
	$elm$html$Html$button,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class('brand-btn'),
			$elm$html$Html$Events$onClick(
			$author$project$View$NavigateTo($author$project$Types$HomePage))
		]),
	_List_fromArray(
		[
			$elm$html$Html$text('AI質問回答支援')
		]));
var $author$project$Types$GuidePage = {$: 6};
var $author$project$Types$ImportPage = {$: 1};
var $author$project$Types$SettingsPage = {$: 5};
var $author$project$View$Common$btnGhostSmClass = 'btn btn-ghost btn-sm';
var $elm$json$Json$Encode$bool = _Json_wrap;
var $elm$html$Html$Attributes$boolProperty = F2(
	function (key, bool) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$bool(bool));
	});
var $elm$html$Html$Attributes$disabled = $elm$html$Html$Attributes$boolProperty('disabled');
var $author$project$View$Common$viewActionButton = F4(
	function (btnClass, isDisabled, msg, labelText) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class(btnClass),
					$elm$html$Html$Attributes$disabled(isDisabled),
					$elm$html$Html$Events$onClick(msg)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(labelText)
				]));
	});
var $author$project$View$viewNavButton = F2(
	function (targetPage, labelText) {
		return A4(
			$author$project$View$Common$viewActionButton,
			$author$project$View$Common$btnGhostSmClass,
			false,
			$author$project$View$NavigateTo(targetPage),
			labelText);
	});
var $author$project$View$viewTopBarActions = function (currentPage) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('top-bar-actions')
			]),
		_List_fromArray(
			[
				A2(
				$author$project$View$Common$viewIf,
				!_Utils_eq(currentPage, $author$project$Types$HomePage),
				A2($author$project$View$viewNavButton, $author$project$Types$HomePage, 'ホーム')),
				A2(
				$author$project$View$Common$viewIf,
				!_Utils_eq(currentPage, $author$project$Types$ImportPage),
				A2($author$project$View$viewNavButton, $author$project$Types$ImportPage, '＋ 質問データ読み込み')),
				A2(
				$author$project$View$Common$viewIf,
				!_Utils_eq(currentPage, $author$project$Types$GuidePage),
				A2($author$project$View$viewNavButton, $author$project$Types$GuidePage, '使い方')),
				A2(
				$author$project$View$Common$viewIf,
				!_Utils_eq(currentPage, $author$project$Types$SettingsPage),
				A2($author$project$View$viewNavButton, $author$project$Types$SettingsPage, '設定'))
			]));
};
var $author$project$View$viewTopBar = function (currentPage) {
	return A2(
		$elm$html$Html$header,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('top-bar')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('top-bar-inner')
					]),
				_List_fromArray(
					[
						$author$project$View$viewBrandButton,
						$author$project$View$viewTopBarActions(currentPage)
					]))
			]));
};
var $author$project$View$Common$viewMaybe = F2(
	function (maybeValue, renderFn) {
		if (!maybeValue.$) {
			var value = maybeValue.a;
			return renderFn(value);
		} else {
			return $elm$html$Html$text('');
		}
	});
var $elm$html$Html$span = _VirtualDom_node('span');
var $author$project$View$viewBannerCloseButton = function (dismissMsg) {
	return A2(
		$elm$html$Html$button,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('banner-close'),
				$elm$html$Html$Events$onClick(dismissMsg)
			]),
		_List_fromArray(
			[
				$elm$html$Html$text('×')
			]));
};
var $author$project$View$viewBanner = F3(
	function (variantClass, dismissMsg, messageText) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('banner ' + variantClass)
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(messageText)
						])),
					$author$project$View$viewBannerCloseButton(dismissMsg)
				]));
	});
var $author$project$View$DismissToast = {$: 2};
var $author$project$View$DismissStorageError = {$: 1};
var $author$project$View$viewBanners = F2(
	function (storageError, toast) {
		return A2(
			$author$project$View$Common$viewIf,
			(!_Utils_eq(storageError, $elm$core$Maybe$Nothing)) || (!_Utils_eq(toast, $elm$core$Maybe$Nothing)),
			A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('banners')
					]),
				_List_fromArray(
					[
						A2(
						$author$project$View$Common$viewMaybe,
						storageError,
						A2($author$project$View$viewBanner, 'banner-error', $author$project$View$DismissStorageError)),
						A2(
						$author$project$View$Common$viewMaybe,
						toast,
						A2($author$project$View$viewBanner, 'banner-toast', $author$project$View$DismissToast))
					])));
	});
var $author$project$View$isAnswerPage = function (page) {
	if (page.$ === 2) {
		return true;
	} else {
		return false;
	}
};
var $author$project$View$themeToAttribute = function (theme) {
	if (!theme) {
		return 'light';
	} else {
		return 'dark';
	}
};
var $elm$html$Html$main_ = _VirtualDom_node('main');
var $author$project$View$Common$pageStackClass = 'page-stack';
var $elm$html$Html$p = _VirtualDom_node('p');
var $elm$html$Html$h2 = _VirtualDom_node('h2');
var $elm$html$Html$section = _VirtualDom_node('section');
var $author$project$View$Common$panelClass = 'panel';
var $author$project$View$Common$btnGroupClass = 'btn-copy btn-group';
var $author$project$View$Home$OpenImportPage = {$: 4};
var $author$project$View$Common$mutedTextClass = 'muted-text';
var $author$project$View$Common$btnPrimarySmClass = 'btn btn-primary btn-sm';
var $author$project$View$Common$sectionTitleClass = 'section-title';
var $author$project$View$Home$viewImportSection = A2(
	$elm$html$Html$section,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$h2,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$sectionTitleClass)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('質問データの読み込み')
						])),
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$mutedTextClass)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('AIが出力したJSONデータを取り込んで回答を開始します。')
						]))
				])),
			A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$btnGroupClass + ' left-align')
				]),
			_List_fromArray(
				[
					A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnPrimarySmClass, false, $author$project$View$Home$OpenImportPage, '＋ 質問データ読み込み')
				]))
		]));
var $elm$core$List$sortBy = _List_sortBy;
var $elm$core$Basics$round = _Basics_round;
var $author$project$Types$computeStats = function (questions) {
	var step = F2(
		function (q, acc) {
			var _v0 = q.aX;
			switch (_v0) {
				case 1:
					return _Utils_update(
						acc,
						{k: acc.k + 1, N: acc.N + 1});
				case 0:
					return _Utils_update(
						acc,
						{k: acc.k + 1, W: acc.W + 1});
				case 2:
					return _Utils_update(
						acc,
						{k: acc.k + 1, O: acc.O + 1});
				default:
					return _Utils_update(
						acc,
						{k: acc.k + 1, S: acc.S + 1});
			}
		});
	var counts = A3(
		$elm$core$List$foldl,
		step,
		{k: 0, ak: 0, S: 0, N: 0, O: 0, W: 0},
		questions);
	var effectiveTotal = counts.k - counts.O;
	var percent = (effectiveTotal <= 0) ? ((counts.k > 0) ? 100 : 0) : $elm$core$Basics$round((counts.N / effectiveTotal) * 100);
	return {k: counts.k, ak: counts.ak, S: counts.S, N: counts.N, O: counts.O, W: counts.W, bc: effectiveTotal, bd: percent};
};
var $elm$core$Basics$ge = _Utils_ge;
var $elm$core$Basics$negate = function (n) {
	return -n;
};
var $elm$time$Time$flooredDiv = F2(
	function (numerator, denominator) {
		return $elm$core$Basics$floor(numerator / denominator);
	});
var $elm$time$Time$toCivil = function (minutes) {
	var rawDay = A2($elm$time$Time$flooredDiv, minutes, 60 * 24) + 719468;
	var era = (((rawDay >= 0) ? rawDay : (rawDay - 146096)) / 146097) | 0;
	var dayOfEra = rawDay - (era * 146097);
	var yearOfEra = ((((dayOfEra - ((dayOfEra / 1460) | 0)) + ((dayOfEra / 36524) | 0)) - ((dayOfEra / 146096) | 0)) / 365) | 0;
	var year = yearOfEra + (era * 400);
	var dayOfYear = dayOfEra - (((365 * yearOfEra) + ((yearOfEra / 4) | 0)) - ((yearOfEra / 100) | 0));
	var mp = (((5 * dayOfYear) + 2) / 153) | 0;
	var month = mp + ((mp < 10) ? 3 : (-9));
	return {
		aD: (dayOfYear - ((((153 * mp) + 2) / 5) | 0)) + 1,
		aM: year + ((month <= 2) ? 1 : 0),
		aP: month
	};
};
var $elm$time$Time$posixToMillis = function (_v0) {
	var millis = _v0;
	return millis;
};
var $elm$time$Time$toAdjustedMinutesHelp = F3(
	function (defaultOffset, posixMinutes, eras) {
		toAdjustedMinutesHelp:
		while (true) {
			if (!eras.b) {
				return posixMinutes + defaultOffset;
			} else {
				var era = eras.a;
				var olderEras = eras.b;
				if (_Utils_cmp(era.ar, posixMinutes) < 0) {
					return posixMinutes + era.aW;
				} else {
					var $temp$defaultOffset = defaultOffset,
						$temp$posixMinutes = posixMinutes,
						$temp$eras = olderEras;
					defaultOffset = $temp$defaultOffset;
					posixMinutes = $temp$posixMinutes;
					eras = $temp$eras;
					continue toAdjustedMinutesHelp;
				}
			}
		}
	});
var $elm$time$Time$toAdjustedMinutes = F2(
	function (_v0, time) {
		var defaultOffset = _v0.a;
		var eras = _v0.b;
		return A3(
			$elm$time$Time$toAdjustedMinutesHelp,
			defaultOffset,
			A2(
				$elm$time$Time$flooredDiv,
				$elm$time$Time$posixToMillis(time),
				60000),
			eras);
	});
var $elm$time$Time$toDay = F2(
	function (zone, time) {
		return $elm$time$Time$toCivil(
			A2($elm$time$Time$toAdjustedMinutes, zone, time)).aD;
	});
var $elm$core$Basics$modBy = _Basics_modBy;
var $elm$time$Time$toHour = F2(
	function (zone, time) {
		return A2(
			$elm$core$Basics$modBy,
			24,
			A2(
				$elm$time$Time$flooredDiv,
				A2($elm$time$Time$toAdjustedMinutes, zone, time),
				60));
	});
var $elm$time$Time$toYear = F2(
	function (zone, time) {
		return $elm$time$Time$toCivil(
			A2($elm$time$Time$toAdjustedMinutes, zone, time)).aM;
	});
var $elm$time$Time$Apr = 3;
var $elm$time$Time$Aug = 7;
var $elm$time$Time$Dec = 11;
var $elm$time$Time$Feb = 1;
var $elm$time$Time$Jan = 0;
var $elm$time$Time$Jul = 6;
var $elm$time$Time$Jun = 5;
var $elm$time$Time$Mar = 2;
var $elm$time$Time$May = 4;
var $elm$time$Time$Nov = 10;
var $elm$time$Time$Oct = 9;
var $elm$time$Time$Sep = 8;
var $elm$time$Time$toMonth = F2(
	function (zone, time) {
		var _v0 = $elm$time$Time$toCivil(
			A2($elm$time$Time$toAdjustedMinutes, zone, time)).aP;
		switch (_v0) {
			case 1:
				return 0;
			case 2:
				return 1;
			case 3:
				return 2;
			case 4:
				return 3;
			case 5:
				return 4;
			case 6:
				return 5;
			case 7:
				return 6;
			case 8:
				return 7;
			case 9:
				return 8;
			case 10:
				return 9;
			case 11:
				return 10;
			default:
				return 11;
		}
	});
var $elm$time$Time$toMinute = F2(
	function (zone, time) {
		return A2(
			$elm$core$Basics$modBy,
			60,
			A2($elm$time$Time$toAdjustedMinutes, zone, time));
	});
var $author$project$View$Common$monthToInt = function (month) {
	switch (month) {
		case 0:
			return 1;
		case 1:
			return 2;
		case 2:
			return 3;
		case 3:
			return 4;
		case 4:
			return 5;
		case 5:
			return 6;
		case 6:
			return 7;
		case 7:
			return 8;
		case 8:
			return 9;
		case 9:
			return 10;
		case 10:
			return 11;
		default:
			return 12;
	}
};
var $author$project$View$Common$padTwoDigits = function (n) {
	return (n < 10) ? ('0' + $elm$core$String$fromInt(n)) : $elm$core$String$fromInt(n);
};
var $author$project$View$Common$formatDateTime = F2(
	function (zone, millis) {
		if (millis <= 0) {
			return '-';
		} else {
			var posix = $elm$time$Time$millisToPosix(millis);
			return $elm$core$String$fromInt(
				A2($elm$time$Time$toYear, zone, posix)) + ('/' + ($author$project$View$Common$padTwoDigits(
				$author$project$View$Common$monthToInt(
					A2($elm$time$Time$toMonth, zone, posix))) + ('/' + ($author$project$View$Common$padTwoDigits(
				A2($elm$time$Time$toDay, zone, posix)) + (' ' + ($author$project$View$Common$padTwoDigits(
				A2($elm$time$Time$toHour, zone, posix)) + (':' + $author$project$View$Common$padTwoDigits(
				A2($elm$time$Time$toMinute, zone, posix)))))))));
		}
	});
var $author$project$View$Home$formatAnswerProgress = function (stats) {
	return '回答 ' + ($elm$core$String$fromInt(stats.N) + (' / ' + ($elm$core$String$fromInt(stats.bc) + (' (' + ($elm$core$String$fromInt(stats.bd) + '%)')))));
};
var $author$project$View$Home$viewSurveyMeta = F3(
	function (zone, updatedAt, stats) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('survey-meta')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(
							A2($author$project$View$Common$formatDateTime, zone, updatedAt))
						])),
					A2(
					$elm$html$Html$span,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$View$Home$formatAnswerProgress(stats))
						]))
				]));
	});
var $elm$virtual_dom$VirtualDom$style = _VirtualDom_style;
var $elm$html$Html$Attributes$style = $elm$virtual_dom$VirtualDom$style;
var $author$project$View$Common$viewProgressBar = function (stats) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('progress-track')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('progress-fill'),
						A2(
						$elm$html$Html$Attributes$style,
						'width',
						$elm$core$String$fromInt(stats.bd) + '%')
					]),
				_List_Nil)
			]));
};
var $author$project$View$Home$viewSurveyOverview = function (overview) {
	return A2(
		$elm$html$Html$p,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('survey-overview')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(overview)
			]));
};
var $author$project$View$Home$CancelRename = {$: 11};
var $author$project$View$Home$ConfirmRename = {$: 10};
var $elm$html$Html$input = _VirtualDom_node('input');
var $elm$html$Html$Attributes$type_ = $elm$html$Html$Attributes$stringProperty('type');
var $elm$html$Html$Attributes$value = $elm$html$Html$Attributes$stringProperty('value');
var $elm$html$Html$Events$alwaysStop = function (x) {
	return _Utils_Tuple2(x, true);
};
var $elm$json$Json$Decode$at = F2(
	function (fields, decoder) {
		return A3($elm$core$List$foldr, $elm$json$Json$Decode$field, decoder, fields);
	});
var $elm$html$Html$Events$targetValue = A2(
	$elm$json$Json$Decode$at,
	_List_fromArray(
		['target', 'value']),
	$elm$json$Json$Decode$string);
var $elm$virtual_dom$VirtualDom$MayStopPropagation = function (a) {
	return {$: 1, a: a};
};
var $elm$html$Html$Events$stopPropagationOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayStopPropagation(decoder));
	});
var $elm$html$Html$Events$onInput = function (tagger) {
	return A2(
		$elm$html$Html$Events$stopPropagationOn,
		'input',
		A2(
			$elm$json$Json$Decode$map,
			$elm$html$Html$Events$alwaysStop,
			A2($elm$json$Json$Decode$map, tagger, $elm$html$Html$Events$targetValue)));
};
var $author$project$View$Common$textInputClass = 'text-input';
var $author$project$View$Home$UpdateRenameDraft = function (a) {
	return {$: 9, a: a};
};
var $author$project$View$Home$viewRenameInput = function (draft) {
	return A2(
		$elm$html$Html$input,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$textInputClass),
				$elm$html$Html$Attributes$type_('text'),
				$elm$html$Html$Attributes$value(draft),
				$elm$html$Html$Events$onInput($author$project$View$Home$UpdateRenameDraft)
			]),
		_List_Nil);
};
var $author$project$View$Home$viewRenameRow = function (draft) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('rename-row')
			]),
		_List_fromArray(
			[
				$author$project$View$Home$viewRenameInput(draft),
				A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnPrimarySmClass, false, $author$project$View$Home$ConfirmRename, '保存'),
				A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnGhostSmClass, false, $author$project$View$Home$CancelRename, '取消')
			]));
};
var $elm$html$Html$h3 = _VirtualDom_node('h3');
var $author$project$View$Home$viewSurveyTitle = function (name) {
	return A2(
		$elm$html$Html$h3,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('survey-name')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(name)
			]));
};
var $author$project$View$Home$viewSurveyTitleOrRename = F2(
	function (renaming, survey) {
		if (renaming.$ === 1) {
			var target = renaming.a;
			return _Utils_eq(target.ax, survey.d) ? $author$project$View$Home$viewRenameRow(target.ao) : $author$project$View$Home$viewSurveyTitle(survey.aI);
		} else {
			return $author$project$View$Home$viewSurveyTitle(survey.aI);
		}
	});
var $author$project$View$Home$viewSurveyCardMain = F4(
	function (zone, renaming, survey, stats) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('survey-item-main')
				]),
			_List_fromArray(
				[
					A2($author$project$View$Home$viewSurveyTitleOrRename, renaming, survey),
					A2(
					$author$project$View$Common$viewIf,
					!$elm$core$String$isEmpty(survey.bv),
					$author$project$View$Home$viewSurveyOverview(survey.bv)),
					A3($author$project$View$Home$viewSurveyMeta, zone, survey.bx, stats),
					$author$project$View$Common$viewProgressBar(stats)
				]));
	});
var $author$project$View$Home$OpenList = function (a) {
	return {$: 6, a: a};
};
var $author$project$View$Home$OpenExport = function (a) {
	return {$: 7, a: a};
};
var $author$project$View$Home$OpenSurvey = function (a) {
	return {$: 5, a: a};
};
var $author$project$View$Home$StartRename = F2(
	function (a, b) {
		return {$: 8, a: a, b: b};
	});
var $author$project$View$Home$CancelDelete = {$: 14};
var $author$project$View$Home$ConfirmDelete = function (a) {
	return {$: 13, a: a};
};
var $author$project$View$Common$btnDangerSmClass = 'btn btn-danger btn-sm';
var $author$project$View$Home$viewDeleteConfirmGroup = function (surveyId) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('delete-confirm-group')
			]),
		_List_fromArray(
			[
				A4(
				$author$project$View$Common$viewActionButton,
				$author$project$View$Common$btnDangerSmClass,
				false,
				$author$project$View$Home$ConfirmDelete(surveyId),
				'削除確定'),
				A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnGhostSmClass, false, $author$project$View$Home$CancelDelete, '取消')
			]));
};
var $author$project$View$Home$RequestDelete = function (a) {
	return {$: 12, a: a};
};
var $author$project$View$Home$viewDeleteRequestButton = function (surveyId) {
	return A2(
		$elm$html$Html$button,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$btnGhostSmClass + ' danger-text'),
				$elm$html$Html$Events$onClick(
				$author$project$View$Home$RequestDelete(surveyId))
			]),
		_List_fromArray(
			[
				$elm$html$Html$text('削除')
			]));
};
var $author$project$View$Home$viewDeleteControls = F2(
	function (deleteConfirm, surveyId) {
		if (deleteConfirm.$ === 1) {
			var targetId = deleteConfirm.a;
			return _Utils_eq(targetId, surveyId) ? $author$project$View$Home$viewDeleteConfirmGroup(surveyId) : $author$project$View$Home$viewDeleteRequestButton(surveyId);
		} else {
			return $author$project$View$Home$viewDeleteRequestButton(surveyId);
		}
	});
var $author$project$View$Common$btnSecondarySmClass = 'btn btn-secondary btn-sm';
var $author$project$View$Home$viewSurveyCardActions = F2(
	function (deleteConfirm, survey) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('survey-item-actions')
				]),
			_List_fromArray(
				[
					A4(
					$author$project$View$Common$viewActionButton,
					$author$project$View$Common$btnPrimarySmClass,
					false,
					$author$project$View$Home$OpenSurvey(survey.d),
					'開く'),
					A4(
					$author$project$View$Common$viewActionButton,
					$author$project$View$Common$btnSecondarySmClass,
					false,
					$author$project$View$Home$OpenList(survey.d),
					'一覧'),
					A4(
					$author$project$View$Common$viewActionButton,
					$author$project$View$Common$btnSecondarySmClass,
					false,
					$author$project$View$Home$OpenExport(survey.d),
					'出力'),
					A4(
					$author$project$View$Common$viewActionButton,
					$author$project$View$Common$btnGhostSmClass,
					false,
					A2($author$project$View$Home$StartRename, survey.d, survey.aI),
					'名称変更'),
					A2($author$project$View$Home$viewDeleteControls, deleteConfirm, survey.d)
				]));
	});
var $author$project$View$Home$viewSurveyCard = F4(
	function (zone, renaming, deleteConfirm, survey) {
		var stats = $author$project$Types$computeStats(survey.U);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('survey-item')
				]),
			_List_fromArray(
				[
					A4($author$project$View$Home$viewSurveyCardMain, zone, renaming, survey, stats),
					A2($author$project$View$Home$viewSurveyCardActions, deleteConfirm, survey)
				]));
	});
var $author$project$View$Common$emptyStateClass = 'empty-state';
var $author$project$View$Home$viewSurveyList = F2(
	function (props, surveys) {
		return $elm$core$List$isEmpty(surveys) ? A2(
			$elm$html$Html$p,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$emptyStateClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('保存されている質問リストはありません。')
				])) : A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('survey-list')
				]),
			A2(
				$elm$core$List$map,
				A3($author$project$View$Home$viewSurveyCard, props.af, props.t, props.P),
				surveys));
	});
var $author$project$View$Common$panelPlainClass = 'panel-plain';
var $author$project$View$Home$ToggleSavedSurveys = {$: 3};
var $author$project$View$Common$panelHeaderRowClass = 'panel-header-row';
var $author$project$View$Home$viewSavedSurveysSection = function (props) {
	var sortedSurveys = $elm$core$List$reverse(
		A2(
			$elm$core$List$sortBy,
			function ($) {
				return $.bx;
			},
			props.a));
	var toggleLabel = props.X ? '閉じる' : '表示';
	var countText = '保存済みの質問リスト（' + ($elm$core$String$fromInt(
		$elm$core$List$length(props.a)) + '件）');
	return A2(
		$elm$html$Html$section,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$panelPlainClass)
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$panelHeaderRowClass)
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$h2,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class($author$project$View$Common$sectionTitleClass)
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(countText)
							])),
						A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnGhostSmClass, false, $author$project$View$Home$ToggleSavedSurveys, toggleLabel)
					])),
				A2(
				$author$project$View$Common$viewIf,
				props.X,
				A2($author$project$View$Home$viewSurveyList, props, sortedSurveys))
			]));
};
var $author$project$View$Home$CopyInitialPrompt = {$: 0};
var $author$project$View$Home$DownloadInitialPrompt = {$: 1};
var $author$project$View$Home$ToggleInitialPrompt = {$: 2};
var $author$project$View$Home$viewTogglePromptButton = function (showPrompt) {
	var labelText = showPrompt ? '閉じる' : '表示';
	return A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnGhostSmClass, false, $author$project$View$Home$ToggleInitialPrompt, labelText);
};
var $author$project$View$Home$viewInitialPromptActions = F2(
	function (showPrompt, isPromptCopied) {
		var copyLabel = isPromptCopied ? 'コピーしました' : 'コピー';
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$btnGroupClass)
				]),
			_List_fromArray(
				[
					A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnPrimarySmClass + ' btn-copy', false, $author$project$View$Home$CopyInitialPrompt, copyLabel),
					A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnSecondarySmClass, false, $author$project$View$Home$DownloadInitialPrompt, 'ダウンロード'),
					$author$project$View$Home$viewTogglePromptButton(showPrompt)
				]));
	});
var $elm$html$Html$h1 = _VirtualDom_node('h1');
var $author$project$View$Home$viewInitialPromptHeading = A2(
	$elm$html$Html$div,
	_List_Nil,
	_List_fromArray(
		[
			A2(
			$elm$html$Html$h1,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$sectionTitleClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('初期プロンプト')
				])),
			A2(
			$elm$html$Html$p,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$mutedTextClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('外部AIに形式とルールを伝える基本プロンプトです。最初にチャットへ貼り付けてテーマを伝えてください。')
				]))
		]));
var $elm$html$Html$pre = _VirtualDom_node('pre');
var $elm$core$Bitwise$and = _Bitwise_and;
var $elm$core$Bitwise$shiftRightBy = _Bitwise_shiftRightBy;
var $elm$core$String$repeatHelp = F3(
	function (n, chunk, result) {
		return (n <= 0) ? result : A3(
			$elm$core$String$repeatHelp,
			n >> 1,
			_Utils_ap(chunk, chunk),
			(!(n & 1)) ? result : _Utils_ap(result, chunk));
	});
var $elm$core$String$repeat = F2(
	function (n, chunk) {
		return A3($elm$core$String$repeatHelp, n, chunk, '');
	});
var $author$project$Prompts$fence = A2($elm$core$String$repeat, 3, '`');
var $author$project$Prompts$initialPrompt = 'ユーザーは「AI質問回答支援アプリ」を使い、あなたが作成した質問集に対して一問一答形式で回答します。\u000D\u000Aユーザーが提示するテーマ（課題整理・計画立案・理解度診断・要件定義など）に合わせて、構造化された質問集（JSON）の作成と、回答結果の分析を行ってください。\u000D\u000A\u000D\u000A### 進行手順\u000D\u000A1. ユーザーから「取り組みたいテーマ・目的」が伝えられます。\u000D\u000A2. 情報を整理・診断するために必要な質問を設計し、下記の「JSONデータ形式」で質問集を出力してください。\u000D\u000A3. ユーザーはアプリ上で1問ずつ回答（`answered` / `pending` / `excluded` / `unknown`（わからない）のステータスや、補足・自信度などのメモを含む）し、その結果をあなたに返します。\u000D\u000A4. 回答結果をもとに分析・整理（診断結果、計画案、要件など）を更新し、さらに確認が必要な事項があれば「重複しない新たな質問集（JSON）」を出力してください。\u000D\u000A\u000D\u000A### 質問作成のルール\u000D\u000A- 質問の粒度は、ユーザーが迷わず答えられるように具体的かつ簡潔にしてください。\u000D\u000A- 専門用語や判断基準がある場合は `description` にわかりやすい補足説明を入れてください。\u000D\u000A- `id` はその質問集の中で一意な文字列（例: \u0022Q-001\u0022, \u0022Q-002\u0022 ...）にしてください。\u000D\u000A- `type`（回答形式）は質問の内容に最適なものを以下の5種類から選んでください：\u000D\u000A  - `\u0022text\u0022`: 自由記述\u000D\u000A  - `\u0022single_choice\u0022`: 単一選択（`options` 配列が必須）\u000D\u000A  - `\u0022multiple_choice\u0022`: 複数選択（`options` 配列が必須）\u000D\u000A  - `\u0022number\u0022`: 数値入力\u000D\u000A  - `\u0022boolean\u0022`: はい/いいえ（真偽値）\u000D\u000A- 数式（KaTeX）を含める場合は、`$ ... $`（インライン）または `$$ ... $$`（ブロック）の LaTeX 記法を使用してください。\u000D\u000A  - **重要**：JSON 文字列内ではバックスラッシュを必ず二重（`\u005C\u005C`）にエスケープしてください（例：`\u005C\u005Cfrac{1}{2}`, `\u005C\u005Ctheta`, `\u005C\u005Csqrt{2}`）。単一の `\u005C` だと JSON パースエラーや文字化けの原因になります。\u000D\u000A\u000D\u000A### 出力する JSON データ形式（厳守）\u000D\u000A必ず有効な JSON のみをコードブロック（' + ($author$project$Prompts$fence + ('json ... ' + ($author$project$Prompts$fence + ('）で出力してください。コメントは含めないでください。\u000D\u000A※以下はデータ構造の見本です。`name`・`overview`・質問内容・`category`・`options` は必ず今回のテーマに合わせてゼロから設計してください。\u000D\u000A\u000D\u000A' + ($author$project$Prompts$fence + ('json\u000D\u000A{\u000D\u000A  \u0022schemaVersion\u0022: \u00221.0\u0022,\u000D\u000A  \u0022name\u0022: \u0022テーマ名（第1回）\u0022,\u000D\u000A  \u0022overview\u0022: \u0022この質問集の目的や前提の要約\u0022,\u000D\u000A  \u0022questions\u0022: [\u000D\u000A    {\u000D\u000A      \u0022id\u0022: \u0022Q-001\u0022,\u000D\u000A      \u0022category\u0022: \u0022基本方針\u0022,\u000D\u000A      \u0022text\u0022: \u0022今回もっとも重視したいポイントは何ですか？\u0022,\u000D\u000A      \u0022description\u0022: \u0022判断の軸となる優先事項を1つ選んでください。\u0022,\u000D\u000A      \u0022type\u0022: \u0022single_choice\u0022,\u000D\u000A      \u0022options\u0022: [\u0022コスト・負担を抑える\u0022, \u0022質・完成度を優先する\u0022, \u0022スピード・手軽さを優先する\u0022, \u0022その他\u0022]\u000D\u000A    },\u000D\u000A    {\u000D\u000A      \u0022id\u0022: \u0022Q-002\u0022,\u000D\u000A      \u0022category\u0022: \u0022前提条件\u0022,\u000D\u000A      \u0022text\u0022: \u0022すでに決まっている制約条件（期限・上限・ルールなど）はありますか？\u0022,\u000D\u000A      \u0022description\u0022: \u0022動かせない前提がある場合は「はい」を選択してください。\u0022,\u000D\u000A      \u0022type\u0022: \u0022boolean\u0022\u000D\u000A    },\u000D\u000A    {\u000D\u000A      \u0022id\u0022: \u0022Q-003\u0022,\u000D\u000A      \u0022category\u0022: \u0022規模・目安\u0022,\u000D\u000A      \u0022text\u0022: \u0022想定している数値の目安（予算・日数・目標スコアなど）はどのくらいですか？\u0022,\u000D\u000A      \u0022description\u0022: \u0022おおよその見込みや希望値で構いません。\u0022,\u000D\u000A      \u0022type\u0022: \u0022number\u0022\u000D\u000A    },\u000D\u000A    {\u000D\u000A      \u0022id\u0022: \u0022Q-004\u0022,\u000D\u000A      \u0022category\u0022: \u0022詳細項目\u0022,\u000D\u000A      \u0022text\u0022: \u0022当てはまるもの、または取り入れたい要素をすべて選んでください。\u0022,\u000D\u000A      \u0022description\u0022: \u0022該当する項目を複数選択できます。\u0022,\u000D\u000A      \u0022type\u0022: \u0022multiple_choice\u0022,\u000D\u000A      \u0022options\u0022: [\u0022選択肢A\u0022, \u0022選択肢B\u0022, \u0022選択肢C\u0022, \u0022選択肢D\u0022]\u000D\u000A    },\u000D\u000A    {\u000D\u000A      \u0022id\u0022: \u0022Q-005\u0022,\u000D\u000A      \u0022category\u0022: \u0022その他\u0022,\u000D\u000A      \u0022text\u0022: \u0022現時点で気になっていることや、迷っている点があれば教えてください。\u0022,\u000D\u000A      \u0022description\u0022: \u0022自由にご記入ください。\u0022,\u000D\u000A      \u0022type\u0022: \u0022text\u0022\u000D\u000A    }\u000D\u000A  ]\u000D\u000A}\u000D\u000A' + ($author$project$Prompts$fence + '\u000D\u000A\u000D\u000A準備ができたら、ユーザーに「今回どのようなテーマ（診断・計画・要件定義・思考整理など）について質問集を作成したいか」を尋ねてください。')))))));
var $author$project$View$Common$codePreviewClass = 'code-preview';
var $author$project$View$Home$viewInitialPromptPreview = A2(
	$elm$html$Html$pre,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$codePreviewClass)
		]),
	_List_fromArray(
		[
			$elm$html$Html$text($author$project$Prompts$initialPrompt)
		]));
var $author$project$View$Home$viewInitialPromptSection = F2(
	function (showPrompt, isPromptCopied) {
		return A2(
			$elm$html$Html$section,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$panelHeaderRowClass)
						]),
					_List_fromArray(
						[
							$author$project$View$Home$viewInitialPromptHeading,
							A2($author$project$View$Home$viewInitialPromptActions, showPrompt, isPromptCopied)
						])),
					A2($author$project$View$Common$viewIf, showPrompt, $author$project$View$Home$viewInitialPromptPreview)
				]));
	});
var $author$project$View$Home$view = function (props) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$pageStackClass)
			]),
		_List_fromArray(
			[
				A2($author$project$View$Home$viewInitialPromptSection, props.Z, props.bG),
				$author$project$View$Home$viewImportSection,
				$author$project$View$Home$viewSavedSurveysSection(props)
			]));
};
var $author$project$View$List$OpenExport = function (a) {
	return {$: 1, a: a};
};
var $author$project$View$List$BackToAnswer = function (a) {
	return {$: 0, a: a};
};
var $author$project$View$Common$SubHeaderList = 0;
var $author$project$View$List$SetQuestionFilter = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$View$Common$viewListToggleButton = F2(
	function (actions, activePage) {
		if (!activePage) {
			return A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnPrimarySmClass, false, actions.bH, '回答に戻る');
		} else {
			return A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnSecondarySmClass, false, actions.by, '質問一覧');
		}
	});
var $author$project$View$Common$viewExportToggleButton = F2(
	function (actions, activePage) {
		if (activePage === 1) {
			return A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnPrimarySmClass, false, actions.bH, '回答に戻る');
		} else {
			return A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnSecondarySmClass, false, actions.bA, 'AIへ出力');
		}
	});
var $author$project$View$Common$viewSubHeaderButtons = F2(
	function (actions, activePage) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$btnGroupClass)
				]),
			_List_fromArray(
				[
					A2($author$project$View$Common$viewListToggleButton, actions, activePage),
					A2($author$project$View$Common$viewExportToggleButton, actions, activePage)
				]));
	});
var $author$project$View$Common$formatStatsSummary = function (stats) {
	return '全' + ($elm$core$String$fromInt(stats.k) + ('問 — 回答済み ' + ($elm$core$String$fromInt(stats.N) + (' · 未回答 ' + ($elm$core$String$fromInt(stats.W) + (' · 保留 ' + ($elm$core$String$fromInt(stats.ak) + (' · 対象外 ' + ($elm$core$String$fromInt(stats.O) + ('（進捗 ' + ($elm$core$String$fromInt(stats.bd) + '%）')))))))))));
};
var $author$project$View$Common$viewSubHeaderSummary = F2(
	function (survey, stats) {
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$h1,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('sub-header-title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(survey.aI)
						])),
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('sub-header-stats')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$View$Common$formatStatsSummary(stats))
						]))
				]));
	});
var $author$project$View$Common$viewSurveySubHeader = F4(
	function (actions, survey, stats, activePage) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('sub-header')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('sub-header-row')
						]),
					_List_fromArray(
						[
							A2($author$project$View$Common$viewSubHeaderSummary, survey, stats),
							A2($author$project$View$Common$viewSubHeaderButtons, actions, activePage)
						])),
					$author$project$View$Common$viewProgressBar(stats)
				]));
	});
var $elm$core$Tuple$pair = F2(
	function (a, b) {
		return _Utils_Tuple2(a, b);
	});
var $elm$core$List$filter = F2(
	function (isGood, list) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, xs) {
					return isGood(x) ? A2($elm$core$List$cons, x, xs) : xs;
				}),
			_List_Nil,
			list);
	});
var $author$project$Types$Unknown = 3;
var $author$project$View$List$matchesFilter = F2(
	function (activeFilter, _v0) {
		var question = _v0.b;
		switch (activeFilter) {
			case 0:
				return true;
			case 1:
				return !question.aX;
			case 2:
				return question.aX === 1;
			case 3:
				return question.aX === 2;
			default:
				return question.aX === 3;
		}
	});
var $author$project$Types$FilterAll = 0;
var $author$project$Types$FilterUnknown = 4;
var $author$project$Types$FilterAnswered = 2;
var $author$project$Types$FilterExcluded = 3;
var $author$project$Types$FilterUnanswered = 1;
var $author$project$View$List$viewFilterButton = F4(
	function (sid, activeFilter, targetFilter, labelText) {
		var btnClass = _Utils_eq(activeFilter, targetFilter) ? $author$project$View$Common$btnPrimarySmClass : $author$project$View$Common$btnGhostSmClass;
		return A4(
			$author$project$View$Common$viewActionButton,
			btnClass,
			false,
			A2($author$project$View$List$SetQuestionFilter, sid, targetFilter),
			labelText);
	});
var $author$project$View$List$viewFilterBar = F3(
	function (sid, activeFilter, stats) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('filter-bar')
				]),
			_List_fromArray(
				[
					A4(
					$author$project$View$List$viewFilterButton,
					sid,
					activeFilter,
					0,
					'すべて ' + $elm$core$String$fromInt(stats.k)),
					A4(
					$author$project$View$List$viewFilterButton,
					sid,
					activeFilter,
					1,
					'未回答 ' + $elm$core$String$fromInt(stats.W)),
					A4(
					$author$project$View$List$viewFilterButton,
					sid,
					activeFilter,
					2,
					'回答済み ' + $elm$core$String$fromInt(stats.N)),
					A4(
					$author$project$View$List$viewFilterButton,
					sid,
					activeFilter,
					3,
					'対象外 ' + $elm$core$String$fromInt(stats.O)),
					A4(
					$author$project$View$List$viewFilterButton,
					sid,
					activeFilter,
					4,
					'わからない ' + $elm$core$String$fromInt(stats.S))
				]));
	});
var $elm$virtual_dom$VirtualDom$node = function (tag) {
	return _VirtualDom_node(
		_VirtualDom_noScript(tag));
};
var $elm$html$Html$node = $elm$virtual_dom$VirtualDom$node;
var $elm$virtual_dom$VirtualDom$property = F2(
	function (key, value) {
		return A2(
			_VirtualDom_property,
			_VirtualDom_noInnerHtmlOrFormAction(key),
			_VirtualDom_noJavaScriptOrHtmlJson(value));
	});
var $elm$html$Html$Attributes$property = $elm$virtual_dom$VirtualDom$property;
var $author$project$View$Math$mathText = function (content) {
	return A3(
		$elm$html$Html$node,
		'katex-text',
		_List_fromArray(
			[
				A2(
				$elm$html$Html$Attributes$property,
				'content',
				$elm$json$Json$Encode$string(content))
			]),
		_List_Nil);
};
var $author$project$View$List$GoToQuestion = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$View$List$formatListItemMeta = F2(
	function (idx, question) {
		return 'Q' + ($elm$core$String$fromInt(idx + 1) + ('  ·  ' + (question.av + ('  ·  ' + question.d))));
	});
var $author$project$View$List$viewListItemStatus = function (statusText) {
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('list-item-status')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(statusText)
			]));
};
var $author$project$View$List$viewListItemTop = F3(
	function (idx, question, statusText) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('list-item-top')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('list-item-meta')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							A2($author$project$View$List$formatListItemMeta, idx, question))
						])),
					A2(
					$author$project$View$Common$viewIf,
					!$elm$core$String$isEmpty(statusText),
					$author$project$View$List$viewListItemStatus(statusText))
				]));
	});
var $author$project$View$List$viewListItemMemo = function (memo) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('list-item-memo')
			]),
		_List_fromArray(
			[
				$author$project$View$Math$mathText('メモ: ' + memo)
			]));
};
var $author$project$View$List$formatStatusLabel = function (status) {
	switch (status) {
		case 0:
			return '';
		case 1:
			return '回答済み';
		case 2:
			return '対象外';
		default:
			return 'わからない';
	}
};
var $author$project$View$List$viewListItemAnswer = function (preview) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('list-item-answer')
			]),
		_List_fromArray(
			[
				$author$project$View$Math$mathText(preview)
			]));
};
var $elm$core$String$fromFloat = _String_fromNumber;
var $author$project$View$List$formatAnswerPreview = function (answer) {
	switch (answer.$) {
		case 0:
			return '';
		case 1:
			var s = answer.a;
			return s;
		case 2:
			var s = answer.a;
			return s;
		case 3:
			var xs = answer.a;
			return A2($elm$core$String$join, ', ', xs);
		case 4:
			var n = answer.a;
			return $elm$core$String$fromFloat(n);
		default:
			var b = answer.a;
			return b ? 'はい' : 'いいえ';
	}
};
var $author$project$View$List$viewQuestionListItem = F2(
	function (sid, _v0) {
		var idx = _v0.a;
		var question = _v0.b;
		var statusText = $author$project$View$List$formatStatusLabel(question.aX);
		var preview = $author$project$View$List$formatAnswerPreview(question.aU);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('question-list-item'),
					$elm$html$Html$Events$onClick(
					A2($author$project$View$List$GoToQuestion, sid, idx))
				]),
			_List_fromArray(
				[
					A3($author$project$View$List$viewListItemTop, idx, question, statusText),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('list-item-text')
						]),
					_List_fromArray(
						[
							$author$project$View$Math$mathText(question.r)
						])),
					A2(
					$author$project$View$Common$viewIf,
					!$elm$core$String$isEmpty(preview),
					$author$project$View$List$viewListItemAnswer(preview)),
					A2(
					$author$project$View$Common$viewIf,
					!$elm$core$String$isEmpty(question.an),
					$author$project$View$List$viewListItemMemo(question.an))
				]));
	});
var $author$project$View$List$viewFilteredQuestions = F2(
	function (sid, filteredIndexed) {
		return $elm$core$List$isEmpty(filteredIndexed) ? A2(
			$elm$html$Html$p,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$emptyStateClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('該当する質問はありません。')
				])) : A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('question-list')
				]),
			A2(
				$elm$core$List$map,
				$author$project$View$List$viewQuestionListItem(sid),
				filteredIndexed));
	});
var $author$project$View$List$viewQuestionListPanel = F3(
	function (survey, activeFilter, stats) {
		var filteredIndexed = A2(
			$elm$core$List$filter,
			$author$project$View$List$matchesFilter(activeFilter),
			A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, survey.U));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$panelPlainClass)
				]),
			_List_fromArray(
				[
					A3($author$project$View$List$viewFilterBar, survey.d, activeFilter, stats),
					A2($author$project$View$List$viewFilteredQuestions, survey.d, filteredIndexed)
				]));
	});
var $author$project$View$List$viewListContent = F2(
	function (survey, activeFilter) {
		var subHeaderActions = {
			by: A2($author$project$View$List$SetQuestionFilter, survey.d, activeFilter),
			bA: $author$project$View$List$OpenExport(survey.d),
			bH: $author$project$View$List$BackToAnswer(survey.d)
		};
		var stats = $author$project$Types$computeStats(survey.U);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$pageStackClass)
				]),
			_List_fromArray(
				[
					A4($author$project$View$Common$viewSurveySubHeader, subHeaderActions, survey, stats, 0),
					A3($author$project$View$List$viewQuestionListPanel, survey, activeFilter, stats)
				]));
	});
var $author$project$View$List$view = function (props) {
	var _v0 = props.R;
	if (_v0.$ === 1) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('質問が見つかりません。')
				]));
	} else {
		var survey = _v0.a;
		return A2($author$project$View$List$viewListContent, survey, props.a9);
	}
};
var $elm$html$Html$ol = _VirtualDom_node('ol');
var $elm$html$Html$li = _VirtualDom_node('li');
var $elm$html$Html$strong = _VirtualDom_node('strong');
var $author$project$View$Guide$viewStep = F3(
	function (num, title, desc) {
		return A2(
			$elm$html$Html$li,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('guide-step')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('guide-step-num')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(num)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('guide-step-body')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$strong,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('guide-step-title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(title)
								])),
							A2(
							$elm$html$Html$p,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class($author$project$View$Common$mutedTextClass)
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(desc)
								]))
						]))
				]));
	});
var $author$project$View$Guide$viewFlowSection = A2(
	$elm$html$Html$section,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$h1,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$sectionTitleClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('使い方（基本の4ステップ）')
				])),
			A2(
			$elm$html$Html$ol,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('guide-steps')
				]),
			_List_fromArray(
				[
					A3($author$project$View$Guide$viewStep, '1', '初期プロンプトをAIに渡す', 'ホームの「初期プロンプト」をコピーし、生成AI（ChatGPT / Claude / Gemini など）に貼り付けて、取り組みたいテーマ（数学の苦手診断、旅行計画、要件定義など）を伝えます。'),
					A3($author$project$View$Guide$viewStep, '2', 'AIが出力したJSONを読み込む', 'AIが質問リストをJSON形式で出力したらコピーし、ヘッダーの「＋ 質問データを読み込み」から貼り付けて読み込みます。'),
					A3($author$project$View$Guide$viewStep, '3', 'アプリ上で回答する', '1問ずつ提示される質問に回答します。答えにくいものは「保留」や「対象外」にし、補足や「勘で答えた」などのメモを残せます。'),
					A3($author$project$View$Guide$viewStep, '4', '結果をAIに返して繰り返す', '「AIへ出力」から回答結果をコピーして同じAIチャットに送信します。追加の質問リスト（JSON）が返ってきたら再度読み込み、納得いくまで繰り返します。')
				]))
		]));
var $author$project$View$Guide$BackToHome = 0;
var $author$project$View$Guide$OpenImportPage = 1;
var $author$project$View$Guide$viewGuideActions = A2(
	$elm$html$Html$div,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$btnGroupClass)
		]),
	_List_fromArray(
		[
			A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnPrimarySmClass, false, 0, '← ホームへ戻る'),
			A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnSecondarySmClass, false, 1, '＋ 新しい質問データを読み込む')
		]));
var $elm$html$Html$ul = _VirtualDom_node('ul');
var $author$project$View$Guide$viewStatusSection = A2(
	$elm$html$Html$section,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$h2,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$sectionTitleClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('ステータスとメモの活用')
				])),
			A2(
			$elm$html$Html$ul,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('guide-bullet-list')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$li,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$strong,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('保留：')
								])),
							$elm$html$Html$text('まだ決めきれない条件や、診断テストで「自信がない・勘で答えた」問題に付けておくと、AIがそれを考慮して次の質問や類題を提案してくれます。')
						])),
					A2(
					$elm$html$Html$li,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$strong,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('対象外：')
								])),
							$elm$html$Html$text('回答する必要がない質問を外せます。完了率（％）の分母からも除外されます。')
						])),
					A2(
					$elm$html$Html$li,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$strong,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('メモ：')
								])),
							$elm$html$Html$text('選択理由や補足条件などを自由に書けます。回答結果と一緒にAIへ渡されます。')
						]))
				]))
		]));
var $author$project$View$Guide$viewMathNoteSection = A2(
	$elm$html$Html$section,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$h2,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$sectionTitleClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('数式表示（KaTeX）とデータ保存')
				])),
			A2(
			$elm$html$Html$ul,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('guide-bullet-list')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$li,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$strong,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('数式表示：')
								])),
							$elm$html$Html$text('質問文や選択肢に $...$ や $$...$$ で書かれた数式が含まれている場合、自動で見やすく整形表示されます。')
						])),
					A2(
					$elm$html$Html$li,
					_List_Nil,
					_List_fromArray(
						[
							A2(
							$elm$html$Html$strong,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('データ保存：')
								])),
							$elm$html$Html$text('回答内容や設定はお使いのブラウザ内（localStorage）に自動保存され、外部サーバーには送信されません。')
						]))
				]))
		]));
var $author$project$View$Guide$viewOverviewSection = A2(
	$elm$html$Html$section,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$h2,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$sectionTitleClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('このアプリの目的')
				])),
			A2(
			$elm$html$Html$p,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$mutedTextClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('ChatGPTなどの対話型AIが作成した質問に、1問ずつ集中して答えるためのシンプルな回答支援アプリです。AIと直接のやり取りを減らして、時間と消費トークンを節約できます。')
				])),
			A2(
			$elm$html$Html$p,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$mutedTextClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('チャット上で大量の質問に答える手間をなくし、「AIが質問を作る → アプリで答える → 結果をAIに返す」のサイクルで、要件定義や旅行計画、各種診断などをスムーズに進められます。')
				])),
			A2(
			$elm$html$Html$p,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$mutedTextClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('アカウント登録は不要で、入力した内容はすべてブラウザ内に自動保存されます。')
				]))
		]));
var $elm$html$Html$kbd = _VirtualDom_node('kbd');
var $author$project$View$Guide$viewKbdRow = F2(
	function (keys, desc) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('guide-kbd-row')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('guide-kbd-keys')
						]),
					A2(
						$elm$core$List$map,
						function (k) {
							return A2(
								$elm$html$Html$kbd,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('guide-kbd')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(k)
									]));
						},
						keys)),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('guide-kbd-desc')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(desc)
						]))
				]));
	});
var $author$project$View$Guide$viewShortcutSection = A2(
	$elm$html$Html$section,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$h2,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$sectionTitleClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('回答画面のキーボード操作')
				])),
			A2(
			$elm$html$Html$p,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$mutedTextClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('問題を切り替えると自動で入力欄にフォーカスが移るため、マウスを使わずに回答できます。')
				])),
			A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('guide-kbd-list')
				]),
			_List_fromArray(
				[
					A2(
					$author$project$View$Guide$viewKbdRow,
					_List_fromArray(
						['Ctrl', 'Enter']),
					'次の質問へ進む（記述式・メモ欄 / Macは Cmd + Enter）'),
					A2(
					$author$project$View$Guide$viewKbdRow,
					_List_fromArray(
						['Enter']),
					'次の質問へ進む（数値入力・選択肢）'),
					A2(
					$author$project$View$Guide$viewKbdRow,
					_List_fromArray(
						['1' + ('〜' + '9')]),
					'選択肢を直接選ぶ / 切り替える'),
					A2(
					$author$project$View$Guide$viewKbdRow,
					_List_fromArray(
						['Y', 'N']),
					'「はい / いいえ」を選ぶ（1 / 2 でも可）'),
					A2(
					$author$project$View$Guide$viewKbdRow,
					_List_fromArray(
						['←', '→']),
					'前後の質問へ移動（文字入力中は Alt + ← / →）'),
					A2(
					$author$project$View$Guide$viewKbdRow,
					_List_fromArray(
						['M']),
					'メモ欄へ移動（入力中は Alt + M / Esc で回答欄へ戻る）'),
					A2(
					$author$project$View$Guide$viewKbdRow,
					_List_fromArray(
						['P', 'X', 'U']),
					'保留 / 対象外 / 次の未回答へ（入力中は Alt 併用）')
				]))
		]));
var $author$project$View$Guide$view = A2(
	$elm$html$Html$div,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$pageStackClass)
		]),
	_List_fromArray(
		[$author$project$View$Guide$viewOverviewSection, $author$project$View$Guide$viewFlowSection, $author$project$View$Guide$viewStatusSection, $author$project$View$Guide$viewShortcutSection, $author$project$View$Guide$viewMathNoteSection, $author$project$View$Guide$viewGuideActions]));
var $author$project$View$Answer$BackToHome = {$: 0};
var $author$project$View$Answer$viewNotFound = A2(
	$elm$html$Html$div,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$p,
			_List_Nil,
			_List_fromArray(
				[
					$elm$html$Html$text('質問リストが見つかりませんでした。')
				])),
			A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnPrimarySmClass, false, $author$project$View$Answer$BackToHome, 'ホームへ戻る')
		]));
var $elm$core$Basics$clamp = F3(
	function (low, high, number) {
		return (_Utils_cmp(number, low) < 0) ? low : ((_Utils_cmp(number, high) > 0) ? high : number);
	});
var $author$project$View$Common$textLinkBtnClass = 'text-link-btn';
var $author$project$View$Answer$viewHomeLinkButton = A2(
	$elm$html$Html$button,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$textLinkBtnClass),
			$elm$html$Html$Events$onClick($author$project$View$Answer$BackToHome)
		]),
	_List_fromArray(
		[
			$elm$html$Html$text('← ホーム')
		]));
var $author$project$View$Answer$OpenList = function (a) {
	return {$: 1, a: a};
};
var $author$project$View$Answer$viewListLinkButton = function (sid) {
	return A2(
		$elm$html$Html$button,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$textLinkBtnClass),
				$elm$html$Html$Events$onClick(
				$author$project$View$Answer$OpenList(sid))
			]),
		_List_fromArray(
			[
				$elm$html$Html$text('一覧')
			]));
};
var $author$project$View$Answer$OpenExport = function (a) {
	return {$: 2, a: a};
};
var $author$project$View$Answer$viewExportLinkButton = function (sid) {
	return A2(
		$elm$html$Html$button,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$textLinkBtnClass),
				$elm$html$Html$Events$onClick(
				$author$project$View$Answer$OpenExport(sid))
			]),
		_List_fromArray(
			[
				$elm$html$Html$text('AIへ出力')
			]));
};
var $author$project$View$Answer$viewEditorTopBar = F2(
	function (sid, surveyName) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-topbar')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('editor-topbar-left')
						]),
					_List_fromArray(
						[
							$author$project$View$Answer$viewHomeLinkButton,
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('editor-sep')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('/')
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('editor-survey-name')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(surveyName)
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('editor-topbar-right')
						]),
					_List_fromArray(
						[
							$author$project$View$Answer$viewListLinkButton(sid),
							$author$project$View$Answer$viewExportLinkButton(sid)
						]))
				]));
	});
var $elm$core$List$drop = F2(
	function (n, list) {
		drop:
		while (true) {
			if (n <= 0) {
				return list;
			} else {
				if (!list.b) {
					return list;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs;
					n = $temp$n;
					list = $temp$list;
					continue drop;
				}
			}
		}
	});
var $elm$core$List$head = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(x);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$View$Answer$getQuestionAt = F2(
	function (idx, questions) {
		return $elm$core$List$head(
			A2($elm$core$List$drop, idx, questions));
	});
var $elm$html$Html$article = _VirtualDom_node('article');
var $author$project$View$Answer$GoToQuestion = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$View$Answer$nextStepMsg = F3(
	function (sid, idx, totalCount) {
		return (_Utils_cmp(idx, totalCount - 1) > -1) ? $author$project$View$Answer$OpenExport(sid) : A2($author$project$View$Answer$GoToQuestion, sid, idx + 1);
	});
var $elm$html$Html$Attributes$id = $elm$html$Html$Attributes$stringProperty('id');
var $elm$html$Html$Attributes$rows = function (n) {
	return A2(
		_VirtualDom_attribute,
		'rows',
		$elm$core$String$fromInt(n));
};
var $elm$html$Html$textarea = _VirtualDom_node('textarea');
var $author$project$View$Answer$UpdateMemo = F3(
	function (a, b, c) {
		return {$: 12, a: a, b: b, c: c};
	});
var $elm$virtual_dom$VirtualDom$MayPreventDefault = function (a) {
	return {$: 2, a: a};
};
var $elm$html$Html$Events$preventDefaultOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayPreventDefault(decoder));
	});
var $author$project$View$Answer$onCtrlEnter = function (msg) {
	return A2(
		$elm$html$Html$Events$preventDefaultOn,
		'keydown',
		A2(
			$elm$json$Json$Decode$andThen,
			function (_v0) {
				var key = _v0.a;
				var ctrl = _v0.b;
				var meta = _v0.c;
				return ((key === 'Enter') && (ctrl || meta)) ? $elm$json$Json$Decode$succeed(
					_Utils_Tuple2(msg, true)) : $elm$json$Json$Decode$fail('not ctrl+enter');
			},
			A4(
				$elm$json$Json$Decode$map3,
				F3(
					function (key, ctrl, meta) {
						return _Utils_Tuple3(key, ctrl, meta);
					}),
				A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
				A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool),
				A2($elm$json$Json$Decode$field, 'metaKey', $elm$json$Json$Decode$bool))));
};
var $elm$html$Html$Attributes$placeholder = $elm$html$Html$Attributes$stringProperty('placeholder');
var $author$project$View$Answer$viewMemoArea = F4(
	function (sid, qid, nextMsg, memo) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-memo-area')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$textarea,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('answer-memo-input'),
							$elm$html$Html$Attributes$class('editor-memo-input'),
							$elm$html$Html$Attributes$rows(2),
							$elm$html$Html$Attributes$placeholder('メモ・保留理由（任意）...（Escで回答欄へ戻る / Ctrl+Enterで次へ）'),
							$elm$html$Html$Attributes$value(memo),
							$elm$html$Html$Events$onInput(
							A2($author$project$View$Answer$UpdateMemo, sid, qid)),
							$author$project$View$Answer$onCtrlEnter(nextMsg)
						]),
					_List_Nil)
				]));
	});
var $author$project$View$Answer$booleanButtonClass = function (isSelected) {
	return isSelected ? 'editor-bool-btn editor-bool-selected' : 'editor-bool-btn';
};
var $author$project$View$Answer$SelectBooleanAnswer = F3(
	function (a, b, c) {
		return {$: 9, a: a, b: b, c: c};
	});
var $author$project$View$Answer$viewBooleanButton = F6(
	function (sid, qid, boolVal, isSelected, isFocusTarget, labelText) {
		var focusAttr = isFocusTarget ? _List_fromArray(
			[
				$elm$html$Html$Attributes$id('answer-focus-target')
			]) : _List_Nil;
		return A2(
			$elm$html$Html$button,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class(
						$author$project$View$Answer$booleanButtonClass(isSelected)),
						$elm$html$Html$Events$onClick(
						A3($author$project$View$Answer$SelectBooleanAnswer, sid, qid, boolVal))
					]),
				focusAttr),
			_List_fromArray(
				[
					$elm$html$Html$text(labelText)
				]));
	});
var $author$project$View$Answer$viewBooleanInput = F3(
	function (sid, qid, answer) {
		var currentBool = function () {
			if (answer.$ === 5) {
				var b = answer.a;
				return $elm$core$Maybe$Just(b);
			} else {
				return $elm$core$Maybe$Nothing;
			}
		}();
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-bool-group')
				]),
			_List_fromArray(
				[
					A6(
					$author$project$View$Answer$viewBooleanButton,
					sid,
					qid,
					true,
					_Utils_eq(
						currentBool,
						$elm$core$Maybe$Just(true)),
					!_Utils_eq(
						currentBool,
						$elm$core$Maybe$Just(false)),
					'はい (Y / 1)'),
					A6(
					$author$project$View$Answer$viewBooleanButton,
					sid,
					qid,
					false,
					_Utils_eq(
						currentBool,
						$elm$core$Maybe$Just(false)),
					_Utils_eq(
						currentBool,
						$elm$core$Maybe$Just(false)),
					'いいえ (N / 2)')
				]));
	});
var $elm$html$Html$Attributes$step = function (n) {
	return A2($elm$html$Html$Attributes$stringProperty, 'step', n);
};
var $author$project$View$Answer$viewNumericError = function (err) {
	return A2(
		$elm$html$Html$p,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('inline-error')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(err)
			]));
};
var $author$project$View$Answer$UpdateNumberInput = F3(
	function (a, b, c) {
		return {$: 8, a: a, b: b, c: c};
	});
var $author$project$View$Answer$onEnterOrCtrlEnter = function (msg) {
	return A2(
		$elm$html$Html$Events$preventDefaultOn,
		'keydown',
		A2(
			$elm$json$Json$Decode$andThen,
			function (_v0) {
				var key = _v0.a;
				var ctrl = _v0.b;
				var meta = _v0.c;
				return ((key === 'Enter') && (ctrl || (meta || (!ctrl)))) ? $elm$json$Json$Decode$succeed(
					_Utils_Tuple2(msg, true)) : $elm$json$Json$Decode$fail('not enter');
			},
			A4(
				$elm$json$Json$Decode$map3,
				F3(
					function (key, ctrl, meta) {
						return _Utils_Tuple3(key, ctrl, meta);
					}),
				A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
				A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool),
				A2($elm$json$Json$Decode$field, 'metaKey', $elm$json$Json$Decode$bool))));
};
var $author$project$View$Answer$viewNumericInput = F4(
	function (sid, qid, nextMsg, numberInput) {
		var _v0 = function () {
			if (!numberInput.$) {
				var raw = numberInput.a;
				return _Utils_Tuple2(raw, $elm$core$Maybe$Nothing);
			} else {
				var errState = numberInput.a;
				return _Utils_Tuple2(
					errState.aF,
					$elm$core$Maybe$Just(errState.y));
			}
		}();
		var rawValue = _v0.a;
		var maybeError = _v0.b;
		var enterAttr = function () {
			if (maybeError.$ === 1) {
				return _List_fromArray(
					[
						$author$project$View$Answer$onEnterOrCtrlEnter(nextMsg)
					]);
			} else {
				return _List_Nil;
			}
		}();
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$input,
					_Utils_ap(
						_List_fromArray(
							[
								$elm$html$Html$Attributes$id('answer-focus-target'),
								$elm$html$Html$Attributes$class('editor-number-input'),
								$elm$html$Html$Attributes$type_('number'),
								$elm$html$Html$Attributes$step('any'),
								$elm$html$Html$Attributes$placeholder('数値を入力...（Enter で次へ）'),
								$elm$html$Html$Attributes$value(rawValue),
								$elm$html$Html$Events$onInput(
								A2($author$project$View$Answer$UpdateNumberInput, sid, qid))
							]),
						enterAttr),
					_List_Nil),
					A2($author$project$View$Common$viewMaybe, maybeError, $author$project$View$Answer$viewNumericError)
				]));
	});
var $author$project$View$Answer$UpdateFreeText = F3(
	function (a, b, c) {
		return {$: 5, a: a, b: b, c: c};
	});
var $author$project$View$Answer$viewFreeTextInput = F4(
	function (sid, qid, nextMsg, answer) {
		var currentVal = function () {
			if (answer.$ === 1) {
				var s = answer.a;
				return s;
			} else {
				return '';
			}
		}();
		return A2(
			$elm$html$Html$textarea,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$id('answer-focus-target'),
					$elm$html$Html$Attributes$class('editor-textarea'),
					$elm$html$Html$Attributes$rows(6),
					$elm$html$Html$Attributes$placeholder('ここに回答を記述...（Ctrl+Enter で次へ）'),
					$elm$html$Html$Attributes$value(currentVal),
					$elm$html$Html$Events$onInput(
					A2($author$project$View$Answer$UpdateFreeText, sid, qid)),
					$author$project$View$Answer$onCtrlEnter(nextMsg)
				]),
			_List_Nil);
	});
var $author$project$View$Answer$choiceItemClass = function (isSelected) {
	return isSelected ? 'editor-choice-item editor-choice-selected' : 'editor-choice-item';
};
var $author$project$View$Answer$boolToAriaChecked = function (flag) {
	return flag ? 'true' : 'false';
};
var $author$project$View$Answer$SelectSingleOption = F3(
	function (a, b, c) {
		return {$: 6, a: a, b: b, c: c};
	});
var $author$project$View$Answer$viewSingleOption = F6(
	function (sid, qid, selected, focusIdx, optIdx, opt) {
		var isSelected = _Utils_eq(
			selected,
			$elm$core$Maybe$Just(opt));
		var focusAttr = _Utils_eq(optIdx, focusIdx) ? _List_fromArray(
			[
				$elm$html$Html$Attributes$id('answer-focus-target')
			]) : _List_Nil;
		return A2(
			$elm$html$Html$button,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Attributes$type_('button'),
						$elm$html$Html$Attributes$class(
						$author$project$View$Answer$choiceItemClass(isSelected)),
						A2($elm$html$Html$Attributes$attribute, 'role', 'radio'),
						A2(
						$elm$html$Html$Attributes$attribute,
						'aria-checked',
						$author$project$View$Answer$boolToAriaChecked(isSelected)),
						$elm$html$Html$Events$onClick(
						A3($author$project$View$Answer$SelectSingleOption, sid, qid, opt))
					]),
				focusAttr),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('editor-choice-marker editor-choice-radio')
						]),
					_List_Nil),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('editor-choice-index')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$elm$core$String$fromInt(optIdx + 1))
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('editor-choice-label')
						]),
					_List_fromArray(
						[
							$author$project$View$Math$mathText(opt)
						]))
				]));
	});
var $author$project$View$Answer$viewSingleChoiceList = F4(
	function (sid, qid, answer, options) {
		var selected = function () {
			if (answer.$ === 2) {
				var s = answer.a;
				return $elm$core$Maybe$Just(s);
			} else {
				return $elm$core$Maybe$Nothing;
			}
		}();
		var focusIdx = A2(
			$elm$core$Maybe$withDefault,
			0,
			A2(
				$elm$core$Maybe$map,
				$elm$core$Tuple$first,
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (_v0) {
							var opt = _v0.b;
							return _Utils_eq(
								selected,
								$elm$core$Maybe$Just(opt));
						},
						A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, options)))));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-choice-list'),
					A2($elm$html$Html$Attributes$attribute, 'role', 'radiogroup')
				]),
			A2(
				$elm$core$List$indexedMap,
				A4($author$project$View$Answer$viewSingleOption, sid, qid, selected, focusIdx),
				options));
	});
var $elm$core$List$any = F2(
	function (isOkay, list) {
		any:
		while (true) {
			if (!list.b) {
				return false;
			} else {
				var x = list.a;
				var xs = list.b;
				if (isOkay(x)) {
					return true;
				} else {
					var $temp$isOkay = isOkay,
						$temp$list = xs;
					isOkay = $temp$isOkay;
					list = $temp$list;
					continue any;
				}
			}
		}
	});
var $elm$core$List$member = F2(
	function (x, xs) {
		return A2(
			$elm$core$List$any,
			function (a) {
				return _Utils_eq(a, x);
			},
			xs);
	});
var $author$project$View$Answer$ToggleMultipleOption = F3(
	function (a, b, c) {
		return {$: 7, a: a, b: b, c: c};
	});
var $author$project$View$Answer$viewMultipleOption = F5(
	function (sid, qid, selectedList, optIdx, opt) {
		var isSelected = A2($elm$core$List$member, opt, selectedList);
		var focusAttr = (!optIdx) ? _List_fromArray(
			[
				$elm$html$Html$Attributes$id('answer-focus-target')
			]) : _List_Nil;
		return A2(
			$elm$html$Html$button,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Attributes$type_('button'),
						$elm$html$Html$Attributes$class(
						$author$project$View$Answer$choiceItemClass(isSelected)),
						A2($elm$html$Html$Attributes$attribute, 'role', 'checkbox'),
						A2(
						$elm$html$Html$Attributes$attribute,
						'aria-checked',
						$author$project$View$Answer$boolToAriaChecked(isSelected)),
						$elm$html$Html$Events$onClick(
						A3($author$project$View$Answer$ToggleMultipleOption, sid, qid, opt))
					]),
				focusAttr),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('editor-choice-marker editor-choice-checkbox')
						]),
					_List_Nil),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('editor-choice-index')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$elm$core$String$fromInt(optIdx + 1))
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('editor-choice-label')
						]),
					_List_fromArray(
						[
							$author$project$View$Math$mathText(opt)
						]))
				]));
	});
var $author$project$View$Answer$viewMultipleChoiceList = F4(
	function (sid, qid, answer, options) {
		var selectedList = function () {
			if (answer.$ === 3) {
				var xs = answer.a;
				return xs;
			} else {
				return _List_Nil;
			}
		}();
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-choice-list'),
					A2($elm$html$Html$Attributes$attribute, 'role', 'group')
				]),
			A2(
				$elm$core$List$indexedMap,
				A3($author$project$View$Answer$viewMultipleOption, sid, qid, selectedList),
				options));
	});
var $author$project$View$Answer$viewAnswerInput = F4(
	function (numberInput, sid, nextMsg, question) {
		var _v0 = question.bp;
		switch (_v0.$) {
			case 0:
				return A4($author$project$View$Answer$viewFreeTextInput, sid, question.d, nextMsg, question.aU);
			case 1:
				var options = _v0.a;
				return A4($author$project$View$Answer$viewSingleChoiceList, sid, question.d, question.aU, options);
			case 2:
				var options = _v0.a;
				return A4($author$project$View$Answer$viewMultipleChoiceList, sid, question.d, question.aU, options);
			case 3:
				return A4($author$project$View$Answer$viewNumericInput, sid, question.d, nextMsg, numberInput);
			default:
				return A3($author$project$View$Answer$viewBooleanInput, sid, question.d, question.aU);
		}
	});
var $author$project$View$Answer$viewAnswerArea = F4(
	function (numberInput, sid, nextMsg, question) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-answer-area')
				]),
			_List_fromArray(
				[
					A4($author$project$View$Answer$viewAnswerInput, numberInput, sid, nextMsg, question)
				]));
	});
var $elm$html$Html$footer = _VirtualDom_node('footer');
var $author$project$View$Answer$viewNextOrExportButton = F3(
	function (sid, idx, totalCount) {
		return (_Utils_cmp(idx, totalCount - 1) > -1) ? A4(
			$author$project$View$Common$viewActionButton,
			$author$project$View$Common$btnPrimarySmClass,
			false,
			$author$project$View$Answer$OpenExport(sid),
			'AIへ出力する →') : A4(
			$author$project$View$Common$viewActionButton,
			$author$project$View$Common$btnPrimarySmClass,
			false,
			A2($author$project$View$Answer$GoToQuestion, sid, idx + 1),
			'次へ →');
	});
var $author$project$View$Answer$GoToNextUnanswered = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$View$Answer$viewNextUnansweredButton = F2(
	function (sid, idx) {
		return A4(
			$author$project$View$Common$viewActionButton,
			$author$project$View$Common$btnGhostSmClass,
			false,
			A2($author$project$View$Answer$GoToNextUnanswered, sid, idx),
			'未回答へ');
	});
var $author$project$View$Answer$viewNavActions = F4(
	function (sid, stats, idx, totalCount) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-nav-actions')
				]),
			_List_fromArray(
				[
					A4(
					$author$project$View$Common$viewActionButton,
					$author$project$View$Common$btnGhostSmClass,
					idx <= 0,
					A2($author$project$View$Answer$GoToQuestion, sid, idx - 1),
					'← 前へ'),
					A2(
					$author$project$View$Common$viewIf,
					stats.W > 0,
					A2($author$project$View$Answer$viewNextUnansweredButton, sid, idx)),
					A3($author$project$View$Answer$viewNextOrExportButton, sid, idx, totalCount)
				]));
	});
var $author$project$View$Answer$ClearQuestionAnswer = F2(
	function (a, b) {
		return {$: 10, a: a, b: b};
	});
var $author$project$View$Answer$viewClearChipButton = F2(
	function (sid, qid) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('btn-chip btn-chip-clear'),
					$elm$html$Html$Events$onClick(
					A2($author$project$View$Answer$ClearQuestionAnswer, sid, qid))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('クリア')
				]));
	});
var $author$project$View$Answer$ToggleUnknownStatus = F2(
	function (a, b) {
		return {$: 19, a: a, b: b};
	});
var $author$project$View$Answer$viewUnknownChipButton = F3(
	function (sid, qid, isUnknown) {
		var chipClass = isUnknown ? 'btn-chip btn-chip-unknown' : 'btn-chip';
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class(chipClass),
					$elm$html$Html$Events$onClick(
					A2($author$project$View$Answer$ToggleUnknownStatus, sid, qid))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('わからない')
				]));
	});
var $author$project$View$Answer$ToggleExcludedStatus = F2(
	function (a, b) {
		return {$: 11, a: a, b: b};
	});
var $author$project$View$Answer$viewExcludedChipButton = F3(
	function (sid, qid, isExcluded) {
		var _v0 = isExcluded ? _Utils_Tuple2('btn-chip btn-chip-excluded', '対象外') : _Utils_Tuple2('btn-chip', '対象外にする');
		var chipClass = _v0.a;
		var labelText = _v0.b;
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class(chipClass),
					$elm$html$Html$Events$onClick(
					A2($author$project$View$Answer$ToggleExcludedStatus, sid, qid))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(labelText)
				]));
	});
var $author$project$View$Answer$viewStatusActions = F2(
	function (sid, question) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-status-actions')
				]),
			_List_fromArray(
				[
					A3($author$project$View$Answer$viewExcludedChipButton, sid, question.d, question.aX === 2),
					A3($author$project$View$Answer$viewUnknownChipButton, sid, question.d, question.aX === 3),
					A2(
					$author$project$View$Common$viewIf,
					!_Utils_eq(question.aU, $author$project$Types$NoAnswer),
					A2($author$project$View$Answer$viewClearChipButton, sid, question.d))
				]));
	});
var $author$project$View$Answer$viewEditorFooter = F5(
	function (sid, stats, idx, totalCount, question) {
		return A2(
			$elm$html$Html$footer,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-footer')
				]),
			_List_fromArray(
				[
					A2($author$project$View$Answer$viewStatusActions, sid, question),
					A4($author$project$View$Answer$viewNavActions, sid, stats, idx, totalCount)
				]));
	});
var $author$project$View$Answer$viewQuestionDescription = function (description) {
	return A2(
		$elm$html$Html$p,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('editor-question-desc')
			]),
		_List_fromArray(
			[
				$author$project$View$Math$mathText(description)
			]));
};
var $author$project$View$Answer$viewQuestionHeader = function (question) {
	return A2(
		$elm$html$Html$header,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('editor-question-header')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$h1,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('editor-question-title')
					]),
				_List_fromArray(
					[
						$author$project$View$Math$mathText(question.r)
					])),
				A2(
				$author$project$View$Common$viewIf,
				!$elm$core$String$isEmpty(question.ay),
				$author$project$View$Answer$viewQuestionDescription(question.ay))
			]));
};
var $elm$html$Html$label = _VirtualDom_node('label');
var $author$project$View$Common$fieldLabelClass = 'field-label';
var $author$project$View$Answer$UpdateDraftText = function (a) {
	return {$: 15, a: a};
};
var $author$project$View$Common$textareaInputClass = 'textarea-input';
var $author$project$View$Answer$viewDraftTextInput = function (textValue) {
	return A2(
		$elm$html$Html$textarea,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$textareaInputClass),
				$elm$html$Html$Attributes$rows(3),
				$elm$html$Html$Attributes$value(textValue),
				$elm$html$Html$Events$onInput($author$project$View$Answer$UpdateDraftText)
			]),
		_List_Nil);
};
var $author$project$View$Answer$UpdateDraftCategory = function (a) {
	return {$: 14, a: a};
};
var $author$project$View$Answer$viewDraftCategoryInput = function (category) {
	return A2(
		$elm$html$Html$input,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$textInputClass),
				$elm$html$Html$Attributes$type_('text'),
				$elm$html$Html$Attributes$value(category),
				$elm$html$Html$Events$onInput($author$project$View$Answer$UpdateDraftCategory)
			]),
		_List_Nil);
};
var $author$project$View$Answer$SaveEditQuestion = F2(
	function (a, b) {
		return {$: 17, a: a, b: b};
	});
var $author$project$View$Answer$CancelEditQuestion = {$: 18};
var $author$project$View$Answer$viewEditQuestionActions = F2(
	function (sid, qid) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$btnGroupClass)
				]),
			_List_fromArray(
				[
					A4(
					$author$project$View$Common$viewActionButton,
					$author$project$View$Common$btnPrimarySmClass,
					false,
					A2($author$project$View$Answer$SaveEditQuestion, sid, qid),
					'保存'),
					A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnGhostSmClass, false, $author$project$View$Answer$CancelEditQuestion, 'キャンセル')
				]));
	});
var $author$project$View$Answer$UpdateDraftDescription = function (a) {
	return {$: 16, a: a};
};
var $author$project$View$Answer$viewDraftDescriptionInput = function (description) {
	return A2(
		$elm$html$Html$textarea,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$textareaInputClass),
				$elm$html$Html$Attributes$rows(2),
				$elm$html$Html$Attributes$value(description),
				$elm$html$Html$Events$onInput($author$project$View$Answer$UpdateDraftDescription)
			]),
		_List_Nil);
};
var $author$project$View$Answer$viewEditQuestionBox = F3(
	function (sid, qid, draft) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('edit-question-box')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$fieldLabelClass)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('カテゴリ')
						])),
					$author$project$View$Answer$viewDraftCategoryInput(draft.av),
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$fieldLabelClass)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('質問文')
						])),
					$author$project$View$Answer$viewDraftTextInput(draft.r),
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$fieldLabelClass)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('説明・補足')
						])),
					$author$project$View$Answer$viewDraftDescriptionInput(draft.ay),
					A2($author$project$View$Answer$viewEditQuestionActions, sid, qid)
				]));
	});
var $author$project$View$Answer$viewQuestionBody = F3(
	function (editState, sid, question) {
		if (editState.$ === 1) {
			var draft = editState.a;
			return A3($author$project$View$Answer$viewEditQuestionBox, sid, question.d, draft);
		} else {
			return $author$project$View$Answer$viewQuestionHeader(question);
		}
	});
var $author$project$View$Answer$viewShortcutHint = function (format) {
	var formatHint = function () {
		switch (format.$) {
			case 0:
				return '[Ctrl+Enter] 次へ  ·  [Alt+←/→] 前後  ·  [Alt+M] メモ  ·  [Alt+P] 保留  ·  [Alt+X] 対象外';
			case 3:
				return '[Enter] 次へ  ·  [Alt+←/→] 前後  ·  [Alt+M] メモ  ·  [Alt+P] 保留  ·  [Alt+X] 対象外';
			case 1:
				return '[1-9] 選択  ·  [Enter / →] 次へ  ·  [←] 前へ  ·  [M] メモ  ·  [P] 保留  ·  [X] 対象外';
			case 2:
				return '[1-9] 切替  ·  [Enter / →] 次へ  ·  [←] 前へ  ·  [M] メモ  ·  [P] 保留  ·  [X] 対象外';
			default:
				return '[Y/1] はい  ·  [N/2] いいえ  ·  [Ctrl+Enter / →] 次へ  ·  [←] 前へ  ·  [M] メモ  ·  [P] 保留';
		}
	}();
	return A2(
		$elm$html$Html$p,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('editor-shortcuts')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(formatHint)
			]));
};
var $author$project$View$Answer$formatQuestionMeta = F3(
	function (idx, totalCount, question) {
		return $elm$core$String$fromInt(idx + 1) + (' / ' + ($elm$core$String$fromInt(totalCount) + ('  ·  ' + (question.av + ('  ·  ' + question.d)))));
	});
var $author$project$View$Answer$viewStatusIndicator = function (status) {
	switch (status) {
		case 0:
			return A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('meta-status meta-unanswered')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('● 未回答')
					]));
		case 1:
			return A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('meta-status meta-answered')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('● 回答済み')
					]));
		case 2:
			return A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('meta-status meta-excluded')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('● 対象外')
					]));
		default:
			return A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('meta-status meta-unknown')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('● 不明')
					]));
	}
};
var $author$project$View$Answer$StartEditQuestion = function (a) {
	return {$: 13, a: a};
};
var $author$project$View$Answer$viewEditTriggerButton = function (question) {
	return A2(
		$elm$html$Html$button,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$textLinkBtnClass + ' editor-edit-trigger'),
				$elm$html$Html$Events$onClick(
				$author$project$View$Answer$StartEditQuestion(question))
			]),
		_List_fromArray(
			[
				$elm$html$Html$text('質問を編集')
			]));
};
var $author$project$View$Answer$viewEditorMetaRow = F4(
	function (editState, idx, totalCount, question) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-meta-row')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('editor-meta-left')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('editor-meta-text')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									A3($author$project$View$Answer$formatQuestionMeta, idx, totalCount, question))
								])),
							$author$project$View$Answer$viewStatusIndicator(question.aX)
						])),
					A2(
					$author$project$View$Common$viewIf,
					_Utils_eq(editState, $author$project$View$Answer$NotEditing),
					$author$project$View$Answer$viewEditTriggerButton(question))
				]));
	});
var $author$project$View$Answer$viewQuestionEditor = F6(
	function (props, sid, stats, idx, totalCount, question) {
		var nextMsg = A3($author$project$View$Answer$nextStepMsg, sid, idx, totalCount);
		return A2(
			$elm$html$Html$article,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-canvas')
				]),
			_List_fromArray(
				[
					A4($author$project$View$Answer$viewEditorMetaRow, props.j, idx, totalCount, question),
					A3($author$project$View$Answer$viewQuestionBody, props.j, sid, question),
					A4($author$project$View$Answer$viewAnswerArea, props.h, sid, nextMsg, question),
					A4($author$project$View$Answer$viewMemoArea, sid, question.d, nextMsg, question.an),
					A5($author$project$View$Answer$viewEditorFooter, sid, stats, idx, totalCount, question),
					$author$project$View$Answer$viewShortcutHint(question.bp)
				]));
	});
var $author$project$View$Answer$viewCurrentQuestion = F5(
	function (props, survey, stats, idx, totalCount) {
		var _v0 = A2($author$project$View$Answer$getQuestionAt, idx, survey.U);
		if (_v0.$ === 1) {
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$emptyStateClass)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('質問リストがありません。')
					]));
		} else {
			var question = _v0.a;
			return A6($author$project$View$Answer$viewQuestionEditor, props, survey.d, stats, idx, totalCount, question);
		}
	});
var $author$project$View$Answer$viewEditorProgressBar = function (completionPercent) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('editor-progress-track')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('editor-progress-fill'),
						A2(
						$elm$html$Html$Attributes$style,
						'width',
						$elm$core$String$fromInt(completionPercent) + '%')
					]),
				_List_Nil)
			]));
};
var $author$project$View$Answer$viewEditorShell = F2(
	function (props, survey) {
		var totalCount = $elm$core$List$length(survey.U);
		var safeIdx = A3(
			$elm$core$Basics$clamp,
			0,
			A2($elm$core$Basics$max, 0, totalCount - 1),
			props.ba);
		var stats = $author$project$Types$computeStats(survey.U);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('editor-shell')
				]),
			_List_fromArray(
				[
					A2($author$project$View$Answer$viewEditorTopBar, survey.d, survey.aI),
					$author$project$View$Answer$viewEditorProgressBar(stats.bd),
					A5($author$project$View$Answer$viewCurrentQuestion, props, survey, stats, safeIdx, totalCount)
				]));
	});
var $author$project$View$Answer$view = function (props) {
	var _v0 = props.R;
	if (_v0.$ === 1) {
		return $author$project$View$Answer$viewNotFound;
	} else {
		var survey = _v0.a;
		return A2($author$project$View$Answer$viewEditorShell, props, survey);
	}
};
var $author$project$View$Export$OpenList = function (a) {
	return {$: 1, a: a};
};
var $author$project$View$Export$BackToAnswer = function (a) {
	return {$: 0, a: a};
};
var $author$project$View$Export$SetExportMode = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$View$Common$SubHeaderExport = 1;
var $elm$json$Json$Encode$int = _Json_wrap;
var $elm$json$Json$Encode$list = F2(
	function (func, entries) {
		return _Json_wrap(
			A3(
				$elm$core$List$foldl,
				_Json_addEntry(func),
				_Json_emptyArray(0),
				entries));
	});
var $elm$json$Json$Encode$object = function (pairs) {
	return _Json_wrap(
		A3(
			$elm$core$List$foldl,
			F2(
				function (_v0, obj) {
					var k = _v0.a;
					var v = _v0.b;
					return A3(_Json_addField, k, v, obj);
				}),
			_Json_emptyObject(0),
			pairs));
};
var $author$project$Codec$encodeStatus = function (status) {
	switch (status) {
		case 0:
			return 'unanswered';
		case 1:
			return 'answered';
		case 2:
			return 'excluded';
		default:
			return 'unknown';
	}
};
var $author$project$Codec$encodeFormatType = function (fmt) {
	switch (fmt.$) {
		case 0:
			return 'text';
		case 1:
			return 'single_choice';
		case 2:
			return 'multiple_choice';
		case 3:
			return 'number';
		default:
			return 'boolean';
	}
};
var $elm$json$Json$Encode$null = _Json_encodeNull;
var $elm$json$Json$Encode$float = _Json_wrap;
var $author$project$Codec$encodeAnswerValue = function (val) {
	switch (val.$) {
		case 0:
			return $elm$json$Json$Encode$null;
		case 1:
			var s = val.a;
			return $elm$json$Json$Encode$string(s);
		case 2:
			var s = val.a;
			return $elm$json$Json$Encode$string(s);
		case 3:
			var xs = val.a;
			return A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, xs);
		case 4:
			var n = val.a;
			return $elm$json$Json$Encode$float(n);
		default:
			var b = val.a;
			return $elm$json$Json$Encode$bool(b);
	}
};
var $author$project$Codec$encodeQuestion = function (q) {
	var optionFields = function () {
		var _v0 = q.bp;
		switch (_v0.$) {
			case 1:
				var opts = _v0.a;
				return _List_fromArray(
					[
						_Utils_Tuple2(
						'options',
						A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, opts))
					]);
			case 2:
				var opts = _v0.a;
				return _List_fromArray(
					[
						_Utils_Tuple2(
						'options',
						A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$string, opts))
					]);
			default:
				return _List_Nil;
		}
	}();
	var answerFields = _List_fromArray(
		[
			_Utils_Tuple2(
			'status',
			$elm$json$Json$Encode$string(
				$author$project$Codec$encodeStatus(q.aX))),
			_Utils_Tuple2(
			'answer',
			$author$project$Codec$encodeAnswerValue(q.aU)),
			_Utils_Tuple2(
			'memo',
			$elm$json$Json$Encode$string(q.an))
		]);
	var baseFields = _List_fromArray(
		[
			_Utils_Tuple2(
			'id',
			$elm$json$Json$Encode$string(q.d)),
			_Utils_Tuple2(
			'category',
			$elm$json$Json$Encode$string(q.av)),
			_Utils_Tuple2(
			'text',
			$elm$json$Json$Encode$string(q.r)),
			_Utils_Tuple2(
			'description',
			$elm$json$Json$Encode$string(q.ay)),
			_Utils_Tuple2(
			'type',
			$elm$json$Json$Encode$string(
				$author$project$Codec$encodeFormatType(q.bp)))
		]);
	return $elm$json$Json$Encode$object(
		_Utils_ap(
			baseFields,
			_Utils_ap(optionFields, answerFields)));
};
var $author$project$Codec$encodeSurvey = function (survey) {
	return $elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'schemaVersion',
				$elm$json$Json$Encode$string(survey.bb)),
				_Utils_Tuple2(
				'id',
				$elm$json$Json$Encode$string(survey.d)),
				_Utils_Tuple2(
				'name',
				$elm$json$Json$Encode$string(survey.aI)),
				_Utils_Tuple2(
				'overview',
				$elm$json$Json$Encode$string(survey.bv)),
				_Utils_Tuple2(
				'createdAt',
				$elm$json$Json$Encode$int(survey.bw)),
				_Utils_Tuple2(
				'updatedAt',
				$elm$json$Json$Encode$int(survey.bx)),
				_Utils_Tuple2(
				'questions',
				A2($elm$json$Json$Encode$list, $author$project$Codec$encodeQuestion, survey.U))
			]));
};
var $author$project$Codec$encodeCompactAnswers = function (survey) {
	var encodeItem = function (q) {
		var answerField = function () {
			var _v0 = q.aU;
			if (!_v0.$) {
				return _List_Nil;
			} else {
				return _List_fromArray(
					[
						_Utils_Tuple2(
						'answer',
						$author$project$Codec$encodeAnswerValue(q.aU))
					]);
			}
		}();
		var memoField = $elm$core$String$isEmpty(
			$elm$core$String$trim(q.an)) ? _List_Nil : _List_fromArray(
			[
				_Utils_Tuple2(
				'memo',
				$elm$json$Json$Encode$string(q.an))
			]);
		var base = _List_fromArray(
			[
				_Utils_Tuple2(
				'id',
				$elm$json$Json$Encode$string(q.d)),
				_Utils_Tuple2(
				'status',
				$elm$json$Json$Encode$string(
					$author$project$Codec$encodeStatus(q.aX)))
			]);
		return $elm$json$Json$Encode$object(
			_Utils_ap(
				base,
				_Utils_ap(answerField, memoField)));
	};
	return $elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'schemaVersion',
				$elm$json$Json$Encode$string(survey.bb)),
				_Utils_Tuple2(
				'surveyName',
				$elm$json$Json$Encode$string(survey.aI)),
				_Utils_Tuple2(
				'answers',
				A2($elm$json$Json$Encode$list, encodeItem, survey.U))
			]));
};
var $author$project$Prompts$formatNoteSection = function (rawNote) {
	var note = $elm$core$String$trim(rawNote);
	return $elm$core$String$isEmpty(note) ? '' : ('\u000D\u000A### ユーザーからの追加指示・補足\u000D\u000A' + (note + '\u000A'));
};
var $author$project$Prompts$buildFullExportPromptWithNote = F3(
	function (survey, jsonString, rawNote) {
		var noteSection = $author$project$Prompts$formatNoteSection(rawNote);
		return '以下は「AI質問回答支援アプリ」から出力された質問集と回答結果（質問文を含む完全版）です。\u000D\u000A質問集の名称: ' + (survey.aI + ('\u000D\u000A\u000D\u000A### 指示\u000D\u000A1. 下記の JSON 内の各質問に対する `answer`（回答内容）、`status`（answered / pending / excluded / unknown / unanswered）、および `memo`（補足・自信度・保留理由など）をすべて分析してください。\u000D\u000A2. 回答内容を踏まえて、現在の整理内容・分析（診断結果、計画案、要件など）を更新してください。\u000D\u000A3. 不足情報・深掘りすべき点・追加で確認したい事項がある場合は、**すでに回答済みの内容と重複しない新たな質問集**を所定の JSON 形式（`schemaVersion: \u00221.0\u0022`）で出力してください。\u000D\u000A4. 目的達成に十分な情報が揃っており追加の質問が不要な場合は、これまでの回答を踏まえた**最終的なまとめ（提案、診断レポート、計画書、要件定義など）**を出力してください。\u000D\u000A' + (noteSection + ('\u000D\u000A' + ($author$project$Prompts$fence + ('json\u000D\u000A' + (jsonString + ('\u000D\u000A' + $author$project$Prompts$fence))))))));
	});
var $author$project$Prompts$buildCompactExportPromptWithNote = F3(
	function (survey, jsonString, rawNote) {
		var noteSection = $author$project$Prompts$formatNoteSection(rawNote);
		return '以下は「' + (survey.aI + ('」に対する回答結果です。\u000D\u000A\u000D\u000A### 指示\u000D\u000A1. 先に出力した各質問の `id` と照合し、`answer`（回答内容）、`status`（answered / pending / excluded / unknown / unanswered）、`memo`（補足・自信度・保留理由など）を分析してください。\u000D\u000A2. 回答内容を踏まえて、現在の整理内容・分析（診断結果、計画案、要件など）を更新してください。\u000D\u000A3. 不足情報・深掘りすべき点・追加で確認したい事項がある場合は、**すでに回答済みの内容と重複しない新たな質問集**を所定の JSON 形式（`schemaVersion: \u00221.0\u0022`）で出力してください。\u000D\u000A4. 目的達成に十分な情報が揃っており追加の質問が不要な場合は、これまでの回答を踏まえた**最終的なまとめ（提案、診断レポート、計画書、要件定義など）**を出力してください。\u000D\u000A' + (noteSection + ('\u000D\u000A' + ($author$project$Prompts$fence + ('json\u000D\u000A' + (jsonString + ('\u000D\u000A' + $author$project$Prompts$fence))))))));
	});
var $author$project$View$Export$buildExportSpec = F3(
	function (mode, exportNote, survey) {
		switch (mode) {
			case 0:
				var jsonStr = A2(
					$elm$json$Json$Encode$encode,
					2,
					$author$project$Codec$encodeCompactAnswers(survey));
				return {
					ac: 'text/plain',
					L: A3($author$project$Prompts$buildCompactExportPromptWithNote, survey, jsonStr, exportNote),
					aj: survey.d + '_answers_for_ai.txt'
				};
			case 1:
				var jsonStr = A2(
					$elm$json$Json$Encode$encode,
					2,
					$author$project$Codec$encodeSurvey(survey));
				return {
					ac: 'text/plain',
					L: A3($author$project$Prompts$buildFullExportPromptWithNote, survey, jsonStr, exportNote),
					aj: survey.d + '_full_for_ai.txt'
				};
			default:
				return {
					ac: 'application/json',
					L: A2(
						$elm$json$Json$Encode$encode,
						2,
						$author$project$Codec$encodeSurvey(survey)),
					aj: survey.d + '.json'
				};
		}
	});
var $author$project$View$Export$viewModeButton = F4(
	function (sid, activeMode, targetMode, labelText) {
		var btnClass = _Utils_eq(activeMode, targetMode) ? $author$project$View$Common$btnPrimarySmClass : $author$project$View$Common$btnGhostSmClass;
		return A4(
			$author$project$View$Common$viewActionButton,
			btnClass,
			false,
			A2($author$project$View$Export$SetExportMode, sid, targetMode),
			labelText);
	});
var $author$project$View$Export$viewModeTabs = F2(
	function (sid, activeMode) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$btnGroupClass)
				]),
			_List_fromArray(
				[
					A4($author$project$View$Export$viewModeButton, sid, activeMode, 0, 'ID＋回答のみ（標準）'),
					A4($author$project$View$Export$viewModeButton, sid, activeMode, 1, '質問文付き（別チャット用）'),
					A4($author$project$View$Export$viewModeButton, sid, activeMode, 2, 'JSONのみ')
				]));
	});
var $author$project$View$Export$UpdateExportNote = function (a) {
	return {$: 3, a: a};
};
var $author$project$View$Export$viewExportNoteArea = function (exportNote) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('export-note-area')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$label,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$fieldLabelClass)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('AIへの追加指示・補足（任意）')
					])),
				A2(
				$elm$html$Html$textarea,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$textareaInputClass),
						$elm$html$Html$Attributes$rows(2),
						$elm$html$Html$Attributes$placeholder('例: Q-003は勘で答えたので類題を出してほしい / 条件が揃ったので最終的なまとめを作ってほしい'),
						$elm$html$Html$Attributes$value(exportNote),
						$elm$html$Html$Events$onInput($author$project$View$Export$UpdateExportNote)
					]),
				_List_Nil)
			]));
};
var $author$project$View$Export$CopyExportText = function (a) {
	return {$: 4, a: a};
};
var $author$project$View$Export$DownloadExportText = F3(
	function (a, b, c) {
		return {$: 5, a: a, b: b, c: c};
	});
var $author$project$View$Export$viewExportActions = F2(
	function (spec, isCopied) {
		var copyLabel = isCopied ? 'コピーしました' : '回答をコピー';
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$btnGroupClass)
				]),
			_List_fromArray(
				[
					A4(
					$author$project$View$Common$viewActionButton,
					$author$project$View$Common$btnPrimarySmClass,
					false,
					$author$project$View$Export$CopyExportText(spec.L),
					copyLabel),
					A4(
					$author$project$View$Common$viewActionButton,
					$author$project$View$Common$btnSecondarySmClass,
					false,
					A3($author$project$View$Export$DownloadExportText, spec.aj, spec.ac, spec.L),
					'ダウンロード')
				]));
	});
var $author$project$View$Export$viewExportActionsBlock = F2(
	function (spec, isCopied) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('export-actions-block')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$mutedTextClass)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('下のボタンで回答内容をコピーまたはダウンロードし、AIのチャットへ貼り付けて送信してください。')
						])),
					A2($author$project$View$Export$viewExportActions, spec, isCopied)
				]));
	});
var $elm$html$Html$details = _VirtualDom_node('details');
var $elm$html$Html$summary = _VirtualDom_node('summary');
var $author$project$View$Export$viewExportPreviewDetails = function (content) {
	return A2(
		$elm$html$Html$details,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('export-preview-details')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$summary,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('export-preview-summary')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('AIに渡す回答（プレビュー）')
					])),
				A2(
				$elm$html$Html$pre,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$codePreviewClass)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(content)
					]))
			]));
};
var $author$project$View$Export$viewExportPanel = F5(
	function (sid, mode, exportNote, spec, isCopied) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$panelHeaderRowClass)
						]),
					_List_fromArray(
						[
							A2($author$project$View$Export$viewModeTabs, sid, mode)
						])),
					A2(
					$author$project$View$Common$viewIf,
					mode !== 2,
					$author$project$View$Export$viewExportNoteArea(exportNote)),
					A2($author$project$View$Export$viewExportActionsBlock, spec, isCopied),
					$author$project$View$Export$viewExportPreviewDetails(spec.L)
				]));
	});
var $author$project$View$Export$OpenImportPage = {$: 6};
var $author$project$View$Export$viewNextStepPanel = A2(
	$elm$html$Html$div,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$panelClass + ' next-step-panel')
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$h3,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$sectionTitleClass)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('次のステップ')
						])),
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$mutedTextClass)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('上の内容をAIに送信し、新しい質問リスト（JSON）が返ってきたらこちらから読み込みます。')
						]))
				])),
			A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnPrimarySmClass, false, $author$project$View$Export$OpenImportPage, '新しい質問リストを読み込む →')
		]));
var $author$project$View$Export$viewExportContent = F4(
	function (survey, mode, exportNote, isCopied) {
		var subHeaderActions = {
			by: $author$project$View$Export$OpenList(survey.d),
			bA: A2($author$project$View$Export$SetExportMode, survey.d, mode),
			bH: $author$project$View$Export$BackToAnswer(survey.d)
		};
		var stats = $author$project$Types$computeStats(survey.U);
		var spec = A3($author$project$View$Export$buildExportSpec, mode, exportNote, survey);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$pageStackClass)
				]),
			_List_fromArray(
				[
					A4($author$project$View$Common$viewSurveySubHeader, subHeaderActions, survey, stats, 1),
					A5($author$project$View$Export$viewExportPanel, survey.d, mode, exportNote, spec, isCopied),
					$author$project$View$Export$viewNextStepPanel
				]));
	});
var $author$project$View$Export$view = function (props) {
	var _v0 = props.R;
	if (_v0.$ === 1) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('質問リストが見つかりません。')
				]));
	} else {
		var survey = _v0.a;
		return A4($author$project$View$Export$viewExportContent, survey, props.aH, props.u, props.a2);
	}
};
var $author$project$View$Import$viewImportError = function (err) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('error-box')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$strong,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text('読み込みエラー')
					])),
				A2(
				$elm$html$Html$pre,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('error-detail')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(err)
					]))
			]));
};
var $author$project$View$Import$SelectJsonFile = {$: 0};
var $author$project$View$Import$viewImportHeader = A2(
	$elm$html$Html$div,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class($author$project$View$Common$panelHeaderRowClass)
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$h1,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$sectionTitleClass)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('質問リストを読み込む')
						])),
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class($author$project$View$Common$mutedTextClass)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('AIが出力したJSONファイルを選択するか、テキストをそのまま貼り付けてください（```json 等の囲みは自動で除去します）。')
						]))
				])),
			A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnSecondarySmClass, false, $author$project$View$Import$SelectJsonFile, 'JSONファイルを選択...')
		]));
var $author$project$View$Import$CancelImport = {$: 3};
var $author$project$View$Import$SubmitImport = {$: 4};
var $author$project$View$Import$ClearImportForm = {$: 2};
var $author$project$View$Import$viewClearButton = A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnGhostSmClass, false, $author$project$View$Import$ClearImportForm, 'クリア');
var $author$project$View$Import$viewImportActions = function (importText) {
	var isSubmitDisabled = $elm$core$String$isEmpty(
		$elm$core$String$trim(importText));
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$btnGroupClass + ' right-align')
			]),
		_List_fromArray(
			[
				A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnGhostSmClass, false, $author$project$View$Import$CancelImport, 'キャンセル'),
				A2(
				$author$project$View$Common$viewIf,
				!$elm$core$String$isEmpty(importText),
				$author$project$View$Import$viewClearButton),
				A4($author$project$View$Common$viewActionButton, $author$project$View$Common$btnPrimarySmClass, isSubmitDisabled, $author$project$View$Import$SubmitImport, '読み込んで回答を始める')
			]));
};
var $author$project$View$Import$UpdateImportText = function (a) {
	return {$: 1, a: a};
};
var $author$project$View$Import$viewImportTextarea = function (importText) {
	return A2(
		$elm$html$Html$textarea,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$textareaInputClass + ' code-font'),
				$elm$html$Html$Attributes$rows(10),
				$elm$html$Html$Attributes$placeholder('ここにAIが出力したJSONテキストを貼り付け...'),
				$elm$html$Html$Attributes$value(importText),
				$elm$html$Html$Events$onInput($author$project$View$Import$UpdateImportText)
			]),
		_List_Nil);
};
var $author$project$View$Import$view = function (props) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$pageStackClass)
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$section,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$panelClass)
					]),
				_List_fromArray(
					[
						$author$project$View$Import$viewImportHeader,
						$author$project$View$Import$viewImportTextarea(props.r),
						A2($author$project$View$Common$viewMaybe, props.y, $author$project$View$Import$viewImportError),
						$author$project$View$Import$viewImportActions(props.r)
					]))
			]));
};
var $author$project$View$Settings$UpdateTheme = function (a) {
	return {$: 0, a: a};
};
var $author$project$View$Settings$viewOptionButton = F3(
	function (isActive, msg, labelText) {
		var btnClass = isActive ? $author$project$View$Common$btnPrimarySmClass : $author$project$View$Common$btnSecondarySmClass;
		return A4($author$project$View$Common$viewActionButton, btnClass, false, msg, labelText);
	});
var $author$project$View$Settings$viewThemeSetting = function (activeTheme) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('setting-row')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$label,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$fieldLabelClass)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('カラーテーマ')
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$btnGroupClass)
					]),
				_List_fromArray(
					[
						A3(
						$author$project$View$Settings$viewOptionButton,
						!activeTheme,
						$author$project$View$Settings$UpdateTheme(0),
						'ライト'),
						A3(
						$author$project$View$Settings$viewOptionButton,
						activeTheme === 1,
						$author$project$View$Settings$UpdateTheme(1),
						'ダーク')
					]))
			]));
};
var $author$project$View$Settings$UpdateFontSize = function (a) {
	return {$: 1, a: a};
};
var $author$project$View$Settings$viewFontSizeSetting = function (activeFontSize) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('setting-row')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$label,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$fieldLabelClass)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('文字サイズ')
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$btnGroupClass)
					]),
				_List_fromArray(
					[
						A3(
						$author$project$View$Settings$viewOptionButton,
						!activeFontSize,
						$author$project$View$Settings$UpdateFontSize(0),
						'小'),
						A3(
						$author$project$View$Settings$viewOptionButton,
						activeFontSize === 1,
						$author$project$View$Settings$UpdateFontSize(1),
						'中（標準）'),
						A3(
						$author$project$View$Settings$viewOptionButton,
						activeFontSize === 2,
						$author$project$View$Settings$UpdateFontSize(2),
						'大')
					]))
			]));
};
var $author$project$View$Settings$UpdateDefaultExportMode = function (a) {
	return {$: 2, a: a};
};
var $author$project$View$Settings$viewExportModeSetting = function (activeMode) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('setting-row')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$label,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$fieldLabelClass)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('AI出力時のデフォルト形式')
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$btnGroupClass)
					]),
				_List_fromArray(
					[
						A3(
						$author$project$View$Settings$viewOptionButton,
						!activeMode,
						$author$project$View$Settings$UpdateDefaultExportMode(0),
						'ID＋回答のみ（標準）'),
						A3(
						$author$project$View$Settings$viewOptionButton,
						activeMode === 1,
						$author$project$View$Settings$UpdateDefaultExportMode(1),
						'質問文付き'),
						A3(
						$author$project$View$Settings$viewOptionButton,
						activeMode === 2,
						$author$project$View$Settings$UpdateDefaultExportMode(2),
						'JSONのみ')
					]))
			]));
};
var $author$project$View$Settings$view = function (settings) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class($author$project$View$Common$panelClass + (' ' + $author$project$View$Common$pageStackClass))
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$h1,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class($author$project$View$Common$sectionTitleClass)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('設定')
					])),
				$author$project$View$Settings$viewThemeSetting(settings.bl),
				$author$project$View$Settings$viewFontSizeSetting(settings.bu),
				$author$project$View$Settings$viewExportModeSetting(settings.Y)
			]));
};
var $author$project$View$HomeMsg = function (a) {
	return {$: 3, a: a};
};
var $author$project$View$ListMsg = function (a) {
	return {$: 6, a: a};
};
var $author$project$View$GuideMsg = function (a) {
	return {$: 9, a: a};
};
var $author$project$View$AnswerMsg = function (a) {
	return {$: 5, a: a};
};
var $author$project$View$ExportMsg = function (a) {
	return {$: 7, a: a};
};
var $author$project$View$ImportMsg = function (a) {
	return {$: 4, a: a};
};
var $author$project$View$SettingsMsg = function (a) {
	return {$: 8, a: a};
};
var $author$project$View$viewPage = function (vm) {
	var _v0 = vm.o;
	switch (_v0.$) {
		case 0:
			return A2(
				$elm$html$Html$map,
				$author$project$View$HomeMsg,
				$author$project$View$Home$view(vm.bg));
		case 1:
			return A2(
				$elm$html$Html$map,
				$author$project$View$ImportMsg,
				$author$project$View$Import$view(vm.n));
		case 2:
			return A2(
				$elm$html$Html$map,
				$author$project$View$AnswerMsg,
				$author$project$View$Answer$view(vm.aU));
		case 3:
			return A2(
				$elm$html$Html$map,
				$author$project$View$ListMsg,
				$author$project$View$List$view(vm.bC));
		case 4:
			return A2(
				$elm$html$Html$map,
				$author$project$View$ExportMsg,
				$author$project$View$Export$view(vm.bo));
		case 5:
			return A2(
				$elm$html$Html$map,
				$author$project$View$SettingsMsg,
				$author$project$View$Settings$view(vm.g));
		default:
			return A2($elm$html$Html$map, $author$project$View$GuideMsg, $author$project$View$Guide$view);
	}
};
var $author$project$View$mainContainerClass = function (page) {
	return $author$project$View$isAnswerPage(page) ? 'main-container main-container-editor' : 'main-container';
};
var $author$project$View$viewMainContainer = function (vm) {
	return A2(
		$elm$html$Html$main_,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class(
				$author$project$View$mainContainerClass(vm.o))
			]),
		_List_fromArray(
			[
				$author$project$View$viewPage(vm)
			]));
};
var $author$project$View$fontSizeToAttribute = function (fontSize) {
	switch (fontSize) {
		case 0:
			return 'small';
		case 1:
			return 'medium';
		default:
			return 'large';
	}
};
var $author$project$View$view = function (vm) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('app-root'),
				A2(
				$elm$html$Html$Attributes$attribute,
				'data-theme',
				$author$project$View$themeToAttribute(vm.g.bl)),
				A2(
				$elm$html$Html$Attributes$attribute,
				'data-font-size',
				$author$project$View$fontSizeToAttribute(vm.g.bu))
			]),
		_List_fromArray(
			[
				A2(
				$author$project$View$Common$viewIf,
				!$author$project$View$isAnswerPage(vm.o),
				$author$project$View$viewTopBar(vm.o)),
				A2($author$project$View$viewBanners, vm.D, vm.A),
				$author$project$View$viewMainContainer(vm)
			]));
};
var $author$project$Main$isTargetCopied = F2(
	function (target, copied) {
		if (!copied.$) {
			var active = copied.a;
			return _Utils_eq(active.as, target);
		} else {
			return false;
		}
	});
var $author$project$Main$CopiedInitialPrompt = 0;
var $author$project$Main$toHomeProps = function (model) {
	return {
		af: model.af,
		a: model.a,
		t: model.t,
		P: model.P,
		bG: A2($author$project$Main$isTargetCopied, 0, model.C),
		X: model.X,
		Z: model.Z
	};
};
var $author$project$SurveyLogic$findSurvey = F2(
	function (sid, surveys) {
		return $elm$core$List$head(
			A2(
				$elm$core$List$filter,
				function (s) {
					return _Utils_eq(s.d, sid);
				},
				surveys));
	});
var $author$project$Main$toListProps = function (model) {
	var _v0 = model.o;
	if (_v0.$ === 3) {
		var sid = _v0.a;
		var filter = _v0.b;
		return {
			R: A2($author$project$SurveyLogic$findSurvey, sid, model.a),
			a9: filter
		};
	} else {
		return {R: $elm$core$Maybe$Nothing, a9: 0};
	}
};
var $author$project$Main$toAnswerProps = function (model) {
	var _v0 = model.o;
	if (_v0.$ === 2) {
		var sid = _v0.a;
		var idx = _v0.b;
		return {
			R: A2($author$project$SurveyLogic$findSurvey, sid, model.a),
			h: model.h,
			ba: idx,
			j: model.j
		};
	} else {
		return {R: $elm$core$Maybe$Nothing, h: model.h, ba: 0, j: model.j};
	}
};
var $author$project$Main$CopiedExportText = 1;
var $author$project$Main$toExportProps = function (model) {
	var _v0 = model.o;
	if (_v0.$ === 4) {
		var sid = _v0.a;
		var mode = _v0.b;
		return {
			aH: mode,
			R: A2($author$project$SurveyLogic$findSurvey, sid, model.a),
			a2: A2($author$project$Main$isTargetCopied, 1, model.C),
			u: model.u
		};
	} else {
		return {
			aH: model.g.Y,
			R: $elm$core$Maybe$Nothing,
			a2: A2($author$project$Main$isTargetCopied, 1, model.C),
			u: model.u
		};
	}
};
var $author$project$Main$toViewModel = function (model) {
	return {
		bg: $author$project$Main$toHomeProps(model),
		o: model.o,
		A: A2(
			$elm$core$Maybe$map,
			function ($) {
				return $.at;
			},
			model.A),
		aU: $author$project$Main$toAnswerProps(model),
		bo: $author$project$Main$toExportProps(model),
		g: model.g,
		n: model.n,
		bC: $author$project$Main$toListProps(model),
		D: model.D
	};
};
var $author$project$Main$view = function (model) {
	return A2(
		$elm$html$Html$map,
		$author$project$Main$Ui,
		$author$project$View$view(
			$author$project$Main$toViewModel(model)));
};
var $elm$core$Platform$Cmd$none = $elm$core$Platform$Cmd$batch(_List_Nil);
var $author$project$Main$withNoCmd = function (model) {
	return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
};
var $author$project$Main$setPage = F2(
	function (page, model) {
		return _Utils_update(
			model,
			{o: page});
	});
var $elm$core$Maybe$andThen = F2(
	function (callback, maybeValue) {
		if (!maybeValue.$) {
			var value = maybeValue.a;
			return callback(value);
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $author$project$SurveyLogic$getQuestionAt = F2(
	function (idx, questions) {
		return $elm$core$List$head(
			A2($elm$core$List$drop, idx, questions));
	});
var $author$project$Main$syncDraftByIndex = F3(
	function (sid, idx, model) {
		var _v0 = A2(
			$elm$core$Maybe$andThen,
			A2(
				$elm$core$Basics$composeR,
				function ($) {
					return $.U;
				},
				$author$project$SurveyLogic$getQuestionAt(idx)),
			A2($author$project$SurveyLogic$findSurvey, sid, model.a));
		if (!_v0.$) {
			var question = _v0.a;
			var _v1 = question.aU;
			if (_v1.$ === 4) {
				var n = _v1.a;
				return _Utils_update(
					model,
					{
						h: $author$project$View$Answer$NumberDraft(
							$elm$core$String$fromFloat(n))
					});
			} else {
				return _Utils_update(
					model,
					{
						h: $author$project$View$Answer$NumberDraft('')
					});
			}
		} else {
			return _Utils_update(
				model,
				{
					h: $author$project$View$Answer$NumberDraft('')
				});
		}
	});
var $author$project$Main$syncDraftForPage = F2(
	function (page, model) {
		if (page.$ === 2) {
			var sid = page.a;
			var idx = page.b;
			return A3($author$project$Main$syncDraftByIndex, sid, idx, model);
		} else {
			return model;
		}
	});
var $author$project$Main$NoOp = {$: 0};
var $elm$core$Basics$never = function (_v0) {
	never:
	while (true) {
		var nvr = _v0;
		var $temp$_v0 = nvr;
		_v0 = $temp$_v0;
		continue never;
	}
};
var $elm$browser$Browser$External = function (a) {
	return {$: 1, a: a};
};
var $elm$browser$Browser$Internal = function (a) {
	return {$: 0, a: a};
};
var $elm$browser$Browser$Dom$NotFound = $elm$core$Basics$identity;
var $elm$url$Url$Http = 0;
var $elm$url$Url$Https = 1;
var $elm$core$String$slice = _String_slice;
var $elm$core$String$length = _String_length;
var $elm$core$String$dropLeft = F2(
	function (n, string) {
		return (n < 1) ? string : A3(
			$elm$core$String$slice,
			n,
			$elm$core$String$length(string),
			string);
	});
var $elm$core$String$startsWith = _String_startsWith;
var $elm$core$String$left = F2(
	function (n, string) {
		return (n < 1) ? '' : A3($elm$core$String$slice, 0, n, string);
	});
var $elm$core$String$indexes = _String_indexes;
var $elm$url$Url$Url = F6(
	function (protocol, host, port_, path, query, fragment) {
		return {aG: host, aJ: path, aQ: port_, aR: query, a0: fragment, a4: protocol};
	});
var $elm$core$String$toInt = _String_toInt;
var $elm$core$String$contains = _String_contains;
var $elm$url$Url$chompBeforePath = F5(
	function (protocol, path, params, frag, str) {
		if ($elm$core$String$isEmpty(str) || A2($elm$core$String$contains, '@', str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, ':', str);
			if (!_v0.b) {
				return $elm$core$Maybe$Just(
					A6($elm$url$Url$Url, protocol, str, $elm$core$Maybe$Nothing, path, params, frag));
			} else {
				if (!_v0.b.b) {
					var i = _v0.a;
					var _v1 = $elm$core$String$toInt(
						A2($elm$core$String$dropLeft, i + 1, str));
					if (_v1.$ === 1) {
						return $elm$core$Maybe$Nothing;
					} else {
						var port_ = _v1;
						return $elm$core$Maybe$Just(
							A6(
								$elm$url$Url$Url,
								protocol,
								A2($elm$core$String$left, i, str),
								port_,
								path,
								params,
								frag));
					}
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}
		}
	});
var $elm$url$Url$chompBeforeQuery = F4(
	function (protocol, params, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '/', str);
			if (!_v0.b) {
				return A5($elm$url$Url$chompBeforePath, protocol, '/', params, frag, str);
			} else {
				var i = _v0.a;
				return A5(
					$elm$url$Url$chompBeforePath,
					protocol,
					A2($elm$core$String$dropLeft, i, str),
					params,
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompBeforeFragment = F3(
	function (protocol, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '?', str);
			if (!_v0.b) {
				return A4($elm$url$Url$chompBeforeQuery, protocol, $elm$core$Maybe$Nothing, frag, str);
			} else {
				var i = _v0.a;
				return A4(
					$elm$url$Url$chompBeforeQuery,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompAfterProtocol = F2(
	function (protocol, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '#', str);
			if (!_v0.b) {
				return A3($elm$url$Url$chompBeforeFragment, protocol, $elm$core$Maybe$Nothing, str);
			} else {
				var i = _v0.a;
				return A3(
					$elm$url$Url$chompBeforeFragment,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$fromString = function (str) {
	return A2($elm$core$String$startsWith, 'http://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		0,
		A2($elm$core$String$dropLeft, 7, str)) : (A2($elm$core$String$startsWith, 'https://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		1,
		A2($elm$core$String$dropLeft, 8, str)) : $elm$core$Maybe$Nothing);
};
var $elm$browser$Browser$Dom$focus = _Browser_call('focus');
var $elm$core$Task$onError = _Scheduler_onError;
var $elm$core$Basics$composeL = F3(
	function (g, f, x) {
		return g(
			f(x));
	});
var $elm$core$Task$attempt = F2(
	function (resultToMessage, task) {
		return $elm$core$Task$command(
			A2(
				$elm$core$Task$onError,
				A2(
					$elm$core$Basics$composeL,
					A2($elm$core$Basics$composeL, $elm$core$Task$succeed, resultToMessage),
					$elm$core$Result$Err),
				A2(
					$elm$core$Task$andThen,
					A2(
						$elm$core$Basics$composeL,
						A2($elm$core$Basics$composeL, $elm$core$Task$succeed, resultToMessage),
						$elm$core$Result$Ok),
					task)));
	});
var $author$project$Main$focusElementCmd = function (elementId) {
	return A2(
		$elm$core$Task$attempt,
		function (_v0) {
			return $author$project$Main$System($author$project$Main$NoOp);
		},
		$elm$browser$Browser$Dom$focus(elementId));
};
var $author$project$Main$focusAnswerInputCmd = $author$project$Main$focusElementCmd('answer-focus-target');
var $author$project$Main$clearTransientStates = F2(
	function (nextPage, model) {
		var nextExportNote = function () {
			var _v1 = _Utils_Tuple2(model.o, nextPage);
			if (_v1.b.$ === 4) {
				if (_v1.a.$ === 4) {
					var _v2 = _v1.a;
					var prevSid = _v2.a;
					var _v3 = _v1.b;
					var nextSid = _v3.a;
					return _Utils_eq(prevSid, nextSid) ? model.u : '';
				} else {
					var _v4 = _v1.b;
					return '';
				}
			} else {
				return model.u;
			}
		}();
		var clearedNumber = function () {
			var _v0 = model.h;
			if (_v0.$ === 1) {
				var errState = _v0.a;
				return $author$project$View$Answer$NumberDraft(errState.aF);
			} else {
				return model.h;
			}
		}();
		var form = model.n;
		return _Utils_update(
			model,
			{
				C: $elm$core$Maybe$Nothing,
				u: nextExportNote,
				n: _Utils_update(
					form,
					{y: $elm$core$Maybe$Nothing}),
				h: clearedNumber,
				j: $author$project$View$Answer$NotEditing
			});
	});
var $author$project$Main$navigateTo = F2(
	function (page, model) {
		var nextModel = A2(
			$author$project$Main$syncDraftForPage,
			page,
			A2(
				$author$project$Main$clearTransientStates,
				page,
				A2($author$project$Main$setPage, page, model)));
		var cmd = function () {
			if (page.$ === 2) {
				return $author$project$Main$focusAnswerInputCmd;
			} else {
				return $elm$core$Platform$Cmd$none;
			}
		}();
		return _Utils_Tuple2(nextModel, cmd);
	});
var $elm$file$File$Download$string = F3(
	function (name, mime, content) {
		return A2(
			$elm$core$Task$perform,
			$elm$core$Basics$never,
			A3(_File_download, name, mime, content));
	});
var $author$project$Main$withCmd = F2(
	function (cmd, model) {
		return _Utils_Tuple2(model, cmd);
	});
var $author$project$Types$ListPage = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$View$Home$Renaming = function (a) {
	return {$: 1, a: a};
};
var $author$project$Types$ExportPage = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $elm$core$Process$sleep = _Process_sleep;
var $elm$core$Basics$always = F2(
	function (a, _v0) {
		return a;
	});
var $author$project$Main$AutoClearCopied = function (a) {
	return {$: 7, a: a};
};
var $author$project$Ports$copyToClipboard = _Platform_outgoingPort('copyToClipboard', $elm$json$Json$Encode$string);
var $author$project$Main$triggerCopy = F3(
	function (target, content, model) {
		var nextId = model.am + 1;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					C: $elm$core$Maybe$Just(
						{d: nextId, as: target}),
					am: nextId
				}),
			$elm$core$Platform$Cmd$batch(
				_List_fromArray(
					[
						$author$project$Ports$copyToClipboard(content),
						A2(
						$elm$core$Task$perform,
						$elm$core$Basics$always(
							$author$project$Main$System(
								$author$project$Main$AutoClearCopied(nextId))),
						$elm$core$Process$sleep(2200))
					])));
	});
var $author$project$Ports$deleteSurvey = _Platform_outgoingPort('deleteSurvey', $elm$json$Json$Encode$string);
var $author$project$Main$deleteSurvey = F2(
	function (sid, model) {
		var nextModel = _Utils_update(
			model,
			{
				a: A2(
					$elm$core$List$filter,
					function (s) {
						return !_Utils_eq(s.d, sid);
					},
					model.a),
				P: $author$project$View$Home$NoDeleteTarget
			});
		return _Utils_Tuple2(
			nextModel,
			$author$project$Ports$deleteSurvey(sid));
	});
var $author$project$View$Home$ConfirmingDelete = function (a) {
	return {$: 1, a: a};
};
var $author$project$SurveyLogic$renameSurvey = F3(
	function (nowMillis, newName, survey) {
		return _Utils_update(
			survey,
			{aI: newName, bx: nowMillis});
	});
var $author$project$Ports$saveSurvey = _Platform_outgoingPort('saveSurvey', $elm$core$Basics$identity);
var $author$project$Main$saveSurveyCmd = F2(
	function (sid, model) {
		var _v0 = A2($author$project$SurveyLogic$findSurvey, sid, model.a);
		if (!_v0.$) {
			var updated = _v0.a;
			return $author$project$Ports$saveSurvey(
				$author$project$Codec$encodeSurvey(updated));
		} else {
			return $elm$core$Platform$Cmd$none;
		}
	});
var $author$project$Main$applySurveyUpdate = F3(
	function (sid, transformSurvey, model) {
		return _Utils_update(
			model,
			{
				a: A2(
					$elm$core$List$map,
					function (s) {
						return _Utils_eq(s.d, sid) ? transformSurvey(s) : s;
					},
					model.a)
			});
	});
var $author$project$Main$confirmSurveyRename = function (model) {
	var _v0 = model.t;
	if (_v0.$ === 1) {
		var target = _v0.a;
		var trimmed = $elm$core$String$trim(target.ao);
		if ($elm$core$String$isEmpty(trimmed)) {
			return $author$project$Main$withNoCmd(
				_Utils_update(
					model,
					{t: $author$project$View$Home$NotRenaming}));
		} else {
			var nextModel = A3(
				$author$project$Main$applySurveyUpdate,
				target.ax,
				A2($author$project$SurveyLogic$renameSurvey, model.G, trimmed),
				_Utils_update(
					model,
					{t: $author$project$View$Home$NotRenaming}));
			return _Utils_Tuple2(
				nextModel,
				A2($author$project$Main$saveSurveyCmd, target.ax, nextModel));
		}
	} else {
		return $author$project$Main$withNoCmd(model);
	}
};
var $author$project$Types$AnswerPage = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$SurveyLogic$findNextUnansweredIndex = F2(
	function (afterIdx, questions) {
		return A2(
			$elm$core$Maybe$map,
			$elm$core$Tuple$first,
			$elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (_v0) {
						var idx = _v0.a;
						var q = _v0.b;
						return (_Utils_cmp(idx, afterIdx) > 0) && (!q.aX);
					},
					A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, questions))));
	});
var $author$project$SurveyLogic$firstUnansweredIndex = function (questions) {
	return A2(
		$elm$core$Maybe$withDefault,
		0,
		A2($author$project$SurveyLogic$findNextUnansweredIndex, -1, questions));
};
var $author$project$Main$openSurveyAtFirstUnanswered = F2(
	function (sid, model) {
		var _v0 = A2($author$project$SurveyLogic$findSurvey, sid, model.a);
		if (!_v0.$) {
			var survey = _v0.a;
			return A2(
				$author$project$Main$navigateTo,
				A2(
					$author$project$Types$AnswerPage,
					sid,
					$author$project$SurveyLogic$firstUnansweredIndex(survey.U)),
				model);
		} else {
			return $author$project$Main$withNoCmd(model);
		}
	});
var $author$project$Main$updateHome = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				return A3($author$project$Main$triggerCopy, 0, $author$project$Prompts$initialPrompt, model);
			case 1:
				return A2(
					$author$project$Main$withCmd,
					A3($elm$file$File$Download$string, 'initial_prompt.txt', 'text/plain', $author$project$Prompts$initialPrompt),
					model);
			case 2:
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{Z: !model.Z}));
			case 3:
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{X: !model.X}));
			case 4:
				return A2($author$project$Main$navigateTo, $author$project$Types$ImportPage, model);
			case 5:
				var sid = msg.a;
				return A2($author$project$Main$openSurveyAtFirstUnanswered, sid, model);
			case 6:
				var sid = msg.a;
				return A2(
					$author$project$Main$navigateTo,
					A2($author$project$Types$ListPage, sid, 0),
					model);
			case 7:
				var sid = msg.a;
				return A2(
					$author$project$Main$navigateTo,
					A2($author$project$Types$ExportPage, sid, model.g.Y),
					model);
			case 8:
				var sid = msg.a;
				var currentName = msg.b;
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{
							t: $author$project$View$Home$Renaming(
								{ao: currentName, ax: sid})
						}));
			case 9:
				var draft = msg.a;
				var _v1 = model.t;
				if (_v1.$ === 1) {
					var target = _v1.a;
					return $author$project$Main$withNoCmd(
						_Utils_update(
							model,
							{
								t: $author$project$View$Home$Renaming(
									_Utils_update(
										target,
										{ao: draft}))
							}));
				} else {
					return $author$project$Main$withNoCmd(model);
				}
			case 10:
				return $author$project$Main$confirmSurveyRename(model);
			case 11:
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{t: $author$project$View$Home$NotRenaming}));
			case 12:
				var sid = msg.a;
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{
							P: $author$project$View$Home$ConfirmingDelete(sid)
						}));
			case 13:
				var sid = msg.a;
				return A2($author$project$Main$deleteSurvey, sid, model);
			default:
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{P: $author$project$View$Home$NoDeleteTarget}));
		}
	});
var $author$project$Main$updateList = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var sid = msg.a;
				return A2($author$project$Main$openSurveyAtFirstUnanswered, sid, model);
			case 1:
				var sid = msg.a;
				return A2(
					$author$project$Main$navigateTo,
					A2($author$project$Types$ExportPage, sid, model.g.Y),
					model);
			case 2:
				var sid = msg.a;
				var filter = msg.b;
				return A2(
					$author$project$Main$navigateTo,
					A2($author$project$Types$ListPage, sid, filter),
					model);
			default:
				var sid = msg.a;
				var idx = msg.b;
				return A2(
					$author$project$Main$navigateTo,
					A2($author$project$Types$AnswerPage, sid, idx),
					model);
		}
	});
var $author$project$Main$updateGuide = F2(
	function (msg, model) {
		if (!msg) {
			return A2($author$project$Main$navigateTo, $author$project$Types$HomePage, model);
		} else {
			return A2($author$project$Main$navigateTo, $author$project$Types$ImportPage, model);
		}
	});
var $author$project$SurveyLogic$clearQuestionAnswer = function (question) {
	return _Utils_update(
		question,
		{aU: $author$project$Types$NoAnswer, aX: 0});
};
var $author$project$SurveyLogic$applyFreeText = F2(
	function (value, question) {
		return $elm$core$String$isEmpty(
			$elm$core$String$trim(value)) ? $author$project$SurveyLogic$clearQuestionAnswer(question) : _Utils_update(
			question,
			{
				aU: $author$project$Types$TextAnswer(value),
				aX: 1
			});
	});
var $author$project$View$Answer$EditingQuestion = function (a) {
	return {$: 1, a: a};
};
var $author$project$SurveyLogic$setQuestionMemo = F2(
	function (memoText, question) {
		return _Utils_update(
			question,
			{an: memoText});
	});
var $author$project$Main$updateEditDraft = F2(
	function (transformDraft, model) {
		var _v0 = model.j;
		if (_v0.$ === 1) {
			var draft = _v0.a;
			return _Utils_update(
				model,
				{
					j: $author$project$View$Answer$EditingQuestion(
						transformDraft(draft))
				});
		} else {
			return model;
		}
	});
var $elm$core$String$toFloat = _String_toFloat;
var $author$project$View$Answer$NumberInvalid = function (a) {
	return {$: 1, a: a};
};
var $author$project$SurveyLogic$applyNumberAnswer = F2(
	function (num, question) {
		return _Utils_update(
			question,
			{
				aU: $author$project$Types$NumberAnswer(num),
				aX: 1
			});
	});
var $author$project$SurveyLogic$updateSurveyQuestion = F4(
	function (nowMillis, qid, transformQuestion, survey) {
		return _Utils_update(
			survey,
			{
				U: A2(
					$elm$core$List$map,
					function (q) {
						return _Utils_eq(q.d, qid) ? transformQuestion(q) : q;
					},
					survey.U),
				bx: nowMillis
			});
	});
var $author$project$Main$saveQuestionUpdate = F4(
	function (sid, qid, transformQuestion, model) {
		var nextModel = A3(
			$author$project$Main$applySurveyUpdate,
			sid,
			A3($author$project$SurveyLogic$updateSurveyQuestion, model.G, qid, transformQuestion),
			model);
		return _Utils_Tuple2(
			nextModel,
			A2($author$project$Main$saveSurveyCmd, sid, nextModel));
	});
var $author$project$Main$applyNumberInput = F4(
	function (sid, qid, raw, model) {
		var trimmed = $elm$core$String$trim(raw);
		if ($elm$core$String$isEmpty(trimmed)) {
			return A4(
				$author$project$Main$saveQuestionUpdate,
				sid,
				qid,
				$author$project$SurveyLogic$clearQuestionAnswer,
				_Utils_update(
					model,
					{
						h: $author$project$View$Answer$NumberDraft(raw)
					}));
		} else {
			var _v0 = $elm$core$String$toFloat(trimmed);
			if (!_v0.$) {
				var num = _v0.a;
				return A4(
					$author$project$Main$saveQuestionUpdate,
					sid,
					qid,
					$author$project$SurveyLogic$applyNumberAnswer(num),
					_Utils_update(
						model,
						{
							h: $author$project$View$Answer$NumberDraft(raw)
						}));
			} else {
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{
							h: $author$project$View$Answer$NumberInvalid(
								{aF: raw, y: '有効な数値を入力してください（例: 100 または 3.5）。'})
						}));
			}
		}
	});
var $author$project$SurveyLogic$applyQuestionEdit = F2(
	function (draft, question) {
		var trimmedCategory = $elm$core$String$trim(draft.av);
		var nextCategory = $elm$core$String$isEmpty(trimmedCategory) ? '全般' : trimmedCategory;
		return _Utils_update(
			question,
			{
				r: $elm$core$String$trim(draft.r),
				av: nextCategory,
				ay: $elm$core$String$trim(draft.ay)
			});
	});
var $author$project$Main$saveQuestionEdit = F3(
	function (sid, qid, model) {
		var _v0 = model.j;
		if (_v0.$ === 1) {
			var draft = _v0.a;
			return $elm$core$String$isEmpty(
				$elm$core$String$trim(draft.r)) ? $author$project$Main$withNoCmd(model) : A4(
				$author$project$Main$saveQuestionUpdate,
				sid,
				qid,
				$author$project$SurveyLogic$applyQuestionEdit(draft),
				_Utils_update(
					model,
					{j: $author$project$View$Answer$NotEditing}));
		} else {
			return $author$project$Main$withNoCmd(model);
		}
	});
var $author$project$SurveyLogic$applySingleChoice = F2(
	function (option, question) {
		return _Utils_update(
			question,
			{
				aU: $author$project$Types$SingleChoiceAnswer(option),
				aX: 1
			});
	});
var $author$project$SurveyLogic$applyBooleanAnswer = F2(
	function (boolVal, question) {
		return _Utils_update(
			question,
			{
				aU: $author$project$Types$BoolAnswer(boolVal),
				aX: 1
			});
	});
var $author$project$SurveyLogic$resolveNextUnansweredIndex = F2(
	function (currentIdx, questions) {
		var _v0 = A2($author$project$SurveyLogic$findNextUnansweredIndex, currentIdx, questions);
		if (!_v0.$) {
			var idx = _v0.a;
			return idx;
		} else {
			return A2(
				$elm$core$Maybe$withDefault,
				currentIdx,
				A2($author$project$SurveyLogic$findNextUnansweredIndex, -1, questions));
		}
	});
var $author$project$Main$goToNextUnanswered = F3(
	function (sid, currentIdx, model) {
		var _v0 = A2($author$project$SurveyLogic$findSurvey, sid, model.a);
		if (!_v0.$) {
			var survey = _v0.a;
			var targetIdx = A2($author$project$SurveyLogic$resolveNextUnansweredIndex, currentIdx, survey.U);
			return A2(
				$author$project$Main$navigateTo,
				A2($author$project$Types$AnswerPage, sid, targetIdx),
				model);
		} else {
			return $author$project$Main$withNoCmd(model);
		}
	});
var $author$project$SurveyLogic$toggleMultipleOption = F2(
	function (option, question) {
		var currentList = function () {
			var _v0 = question.aU;
			if (_v0.$ === 3) {
				var xs = _v0.a;
				return xs;
			} else {
				return _List_Nil;
			}
		}();
		var nextList = A2($elm$core$List$member, option, currentList) ? A2(
			$elm$core$List$filter,
			$elm$core$Basics$neq(option),
			currentList) : _Utils_ap(
			currentList,
			_List_fromArray(
				[option]));
		return $elm$core$List$isEmpty(nextList) ? $author$project$SurveyLogic$clearQuestionAnswer(question) : _Utils_update(
			question,
			{
				aU: $author$project$Types$MultipleChoiceAnswer(nextList),
				aX: 1
			});
	});
var $author$project$SurveyLogic$defaultStatusForAnswer = function (answer) {
	return _Utils_eq(answer, $author$project$Types$NoAnswer) ? 0 : 1;
};
var $author$project$SurveyLogic$toggleQuestionStatus = F2(
	function (targetStatus, question) {
		return _Utils_eq(question.aX, targetStatus) ? _Utils_update(
			question,
			{
				aX: $author$project$SurveyLogic$defaultStatusForAnswer(question.aU)
			}) : _Utils_update(
			question,
			{aX: targetStatus});
	});
var $author$project$Main$updateAnswer = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				return A2($author$project$Main$navigateTo, $author$project$Types$HomePage, model);
			case 1:
				var sid = msg.a;
				return A2(
					$author$project$Main$navigateTo,
					A2($author$project$Types$ListPage, sid, 0),
					model);
			case 2:
				var sid = msg.a;
				return A2(
					$author$project$Main$navigateTo,
					A2($author$project$Types$ExportPage, sid, model.g.Y),
					model);
			case 3:
				var sid = msg.a;
				var idx = msg.b;
				return A2(
					$author$project$Main$navigateTo,
					A2($author$project$Types$AnswerPage, sid, idx),
					model);
			case 4:
				var sid = msg.a;
				var currentIdx = msg.b;
				return A3($author$project$Main$goToNextUnanswered, sid, currentIdx, model);
			case 5:
				var sid = msg.a;
				var qid = msg.b;
				var value = msg.c;
				return A4(
					$author$project$Main$saveQuestionUpdate,
					sid,
					qid,
					$author$project$SurveyLogic$applyFreeText(value),
					model);
			case 6:
				var sid = msg.a;
				var qid = msg.b;
				var option = msg.c;
				return A4(
					$author$project$Main$saveQuestionUpdate,
					sid,
					qid,
					$author$project$SurveyLogic$applySingleChoice(option),
					model);
			case 7:
				var sid = msg.a;
				var qid = msg.b;
				var option = msg.c;
				return A4(
					$author$project$Main$saveQuestionUpdate,
					sid,
					qid,
					$author$project$SurveyLogic$toggleMultipleOption(option),
					model);
			case 8:
				var sid = msg.a;
				var qid = msg.b;
				var raw = msg.c;
				return A4($author$project$Main$applyNumberInput, sid, qid, raw, model);
			case 9:
				var sid = msg.a;
				var qid = msg.b;
				var boolVal = msg.c;
				return A4(
					$author$project$Main$saveQuestionUpdate,
					sid,
					qid,
					$author$project$SurveyLogic$applyBooleanAnswer(boolVal),
					model);
			case 10:
				var sid = msg.a;
				var qid = msg.b;
				return A4(
					$author$project$Main$saveQuestionUpdate,
					sid,
					qid,
					$author$project$SurveyLogic$clearQuestionAnswer,
					_Utils_update(
						model,
						{
							h: $author$project$View$Answer$NumberDraft('')
						}));
			case 11:
				var sid = msg.a;
				var qid = msg.b;
				return A4(
					$author$project$Main$saveQuestionUpdate,
					sid,
					qid,
					$author$project$SurveyLogic$toggleQuestionStatus(2),
					model);
			case 12:
				var sid = msg.a;
				var qid = msg.b;
				var memoText = msg.c;
				return A4(
					$author$project$Main$saveQuestionUpdate,
					sid,
					qid,
					$author$project$SurveyLogic$setQuestionMemo(memoText),
					model);
			case 13:
				var question = msg.a;
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{
							j: $author$project$View$Answer$EditingQuestion(
								{r: question.r, av: question.av, ay: question.ay})
						}));
			case 14:
				var category = msg.a;
				return $author$project$Main$withNoCmd(
					A2(
						$author$project$Main$updateEditDraft,
						function (d) {
							return _Utils_update(
								d,
								{av: category});
						},
						model));
			case 15:
				var textValue = msg.a;
				return $author$project$Main$withNoCmd(
					A2(
						$author$project$Main$updateEditDraft,
						function (d) {
							return _Utils_update(
								d,
								{r: textValue});
						},
						model));
			case 16:
				var description = msg.a;
				return $author$project$Main$withNoCmd(
					A2(
						$author$project$Main$updateEditDraft,
						function (d) {
							return _Utils_update(
								d,
								{ay: description});
						},
						model));
			case 17:
				var sid = msg.a;
				var qid = msg.b;
				return A3($author$project$Main$saveQuestionEdit, sid, qid, model);
			case 18:
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{j: $author$project$View$Answer$NotEditing}));
			default:
				var sid = msg.a;
				var qid = msg.b;
				return A4(
					$author$project$Main$saveQuestionUpdate,
					sid,
					qid,
					$author$project$SurveyLogic$toggleQuestionStatus(3),
					model);
		}
	});
var $author$project$Main$updateExport = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var sid = msg.a;
				return A2($author$project$Main$openSurveyAtFirstUnanswered, sid, model);
			case 1:
				var sid = msg.a;
				return A2(
					$author$project$Main$navigateTo,
					A2($author$project$Types$ListPage, sid, 0),
					model);
			case 2:
				var sid = msg.a;
				var mode = msg.b;
				return A2(
					$author$project$Main$navigateTo,
					A2($author$project$Types$ExportPage, sid, mode),
					model);
			case 3:
				var note = msg.a;
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{u: note}));
			case 4:
				var content = msg.a;
				return A3($author$project$Main$triggerCopy, 1, content, model);
			case 5:
				var filename = msg.a;
				var mime = msg.b;
				var content = msg.c;
				return A2(
					$author$project$Main$withCmd,
					A3($elm$file$File$Download$string, filename, mime, content),
					model);
			default:
				return A2($author$project$Main$navigateTo, $author$project$Types$ImportPage, model);
		}
	});
var $elm$file$File$Select$file = F2(
	function (mimes, toMsg) {
		return A2(
			$elm$core$Task$perform,
			toMsg,
			_File_uploadOne(mimes));
	});
var $author$project$Main$ImportFile = function (a) {
	return {$: 1, a: a};
};
var $author$project$Main$GotJsonFile = function (a) {
	return {$: 0, a: a};
};
var $elm$random$Random$Generator = $elm$core$Basics$identity;
var $elm$random$Random$map = F2(
	function (func, _v0) {
		var genA = _v0;
		return function (seed0) {
			var _v1 = genA(seed0);
			var a = _v1.a;
			var seed1 = _v1.b;
			return _Utils_Tuple2(
				func(a),
				seed1);
		};
	});
var $elm$random$Random$Seed = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$core$Bitwise$shiftRightZfBy = _Bitwise_shiftRightZfBy;
var $elm$random$Random$next = function (_v0) {
	var state0 = _v0.a;
	var incr = _v0.b;
	return A2($elm$random$Random$Seed, ((state0 * 1664525) + incr) >>> 0, incr);
};
var $elm$random$Random$initialSeed = function (x) {
	var _v0 = $elm$random$Random$next(
		A2($elm$random$Random$Seed, 0, 1013904223));
	var state1 = _v0.a;
	var incr = _v0.b;
	var state2 = (state1 + x) >>> 0;
	return $elm$random$Random$next(
		A2($elm$random$Random$Seed, state2, incr));
};
var $elm$random$Random$init = A2(
	$elm$core$Task$andThen,
	function (time) {
		return $elm$core$Task$succeed(
			$elm$random$Random$initialSeed(
				$elm$time$Time$posixToMillis(time)));
	},
	$elm$time$Time$now);
var $elm$random$Random$step = F2(
	function (_v0, seed) {
		var generator = _v0;
		return generator(seed);
	});
var $elm$random$Random$onEffects = F3(
	function (router, commands, seed) {
		if (!commands.b) {
			return $elm$core$Task$succeed(seed);
		} else {
			var generator = commands.a;
			var rest = commands.b;
			var _v1 = A2($elm$random$Random$step, generator, seed);
			var value = _v1.a;
			var newSeed = _v1.b;
			return A2(
				$elm$core$Task$andThen,
				function (_v2) {
					return A3($elm$random$Random$onEffects, router, rest, newSeed);
				},
				A2($elm$core$Platform$sendToApp, router, value));
		}
	});
var $elm$random$Random$onSelfMsg = F3(
	function (_v0, _v1, seed) {
		return $elm$core$Task$succeed(seed);
	});
var $elm$random$Random$Generate = $elm$core$Basics$identity;
var $elm$random$Random$cmdMap = F2(
	function (func, _v0) {
		var generator = _v0;
		return A2($elm$random$Random$map, func, generator);
	});
_Platform_effectManagers['Random'] = _Platform_createManager($elm$random$Random$init, $elm$random$Random$onEffects, $elm$random$Random$onSelfMsg, $elm$random$Random$cmdMap);
var $elm$random$Random$command = _Platform_leaf('Random');
var $elm$random$Random$generate = F2(
	function (tagger, generator) {
		return $elm$random$Random$command(
			A2($elm$random$Random$map, tagger, generator));
	});
var $author$project$Main$GotImportId = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $elm$core$Bitwise$xor = _Bitwise_xor;
var $elm$random$Random$peel = function (_v0) {
	var state = _v0.a;
	var word = (state ^ (state >>> ((state >>> 28) + 4))) * 277803737;
	return ((word >>> 22) ^ word) >>> 0;
};
var $elm$random$Random$int = F2(
	function (a, b) {
		return function (seed0) {
			var _v0 = (_Utils_cmp(a, b) < 0) ? _Utils_Tuple2(a, b) : _Utils_Tuple2(b, a);
			var lo = _v0.a;
			var hi = _v0.b;
			var range = (hi - lo) + 1;
			if (!((range - 1) & range)) {
				return _Utils_Tuple2(
					(((range - 1) & $elm$random$Random$peel(seed0)) >>> 0) + lo,
					$elm$random$Random$next(seed0));
			} else {
				var threshhold = (((-range) >>> 0) % range) >>> 0;
				var accountForBias = function (seed) {
					accountForBias:
					while (true) {
						var seedN = $elm$random$Random$next(seed);
						var x = $elm$random$Random$peel(seed);
						if (_Utils_cmp(x, threshhold) < 0) {
							var $temp$seed = seedN;
							seed = $temp$seed;
							continue accountForBias;
						} else {
							return _Utils_Tuple2((x % range) + lo, seedN);
						}
					}
				};
				return accountForBias(seed0);
			}
		};
	});
var $elm$random$Random$listHelp = F4(
	function (revList, n, gen, seed) {
		listHelp:
		while (true) {
			if (n < 1) {
				return _Utils_Tuple2(revList, seed);
			} else {
				var _v0 = gen(seed);
				var value = _v0.a;
				var newSeed = _v0.b;
				var $temp$revList = A2($elm$core$List$cons, value, revList),
					$temp$n = n - 1,
					$temp$gen = gen,
					$temp$seed = newSeed;
				revList = $temp$revList;
				n = $temp$n;
				gen = $temp$gen;
				seed = $temp$seed;
				continue listHelp;
			}
		}
	});
var $elm$random$Random$list = F2(
	function (n, _v0) {
		var gen = _v0;
		return function (seed) {
			return A4($elm$random$Random$listHelp, _List_Nil, n, gen, seed);
		};
	});
var $elm$core$String$fromList = _String_fromList;
var $elm$core$Char$fromCode = _Char_fromCode;
var $author$project$SurveyLogic$intToHexChar = function (n) {
	switch (n) {
		case 10:
			return 'a';
		case 11:
			return 'b';
		case 12:
			return 'c';
		case 13:
			return 'd';
		case 14:
			return 'e';
		case 15:
			return 'f';
		default:
			return $elm$core$Char$fromCode(48 + n);
	}
};
var $author$project$SurveyLogic$uuidGenerator = A2(
	$elm$random$Random$map,
	function (chars) {
		return 'srv-' + $elm$core$String$fromList(chars);
	},
	A2(
		$elm$random$Random$list,
		16,
		A2(
			$elm$random$Random$map,
			$author$project$SurveyLogic$intToHexChar,
			A2($elm$random$Random$int, 0, 15))));
var $author$project$Main$generateImportIdCmd = function (content) {
	return A2(
		$elm$random$Random$generate,
		A2(
			$elm$core$Basics$composeR,
			$author$project$Main$GotImportId(content),
			$author$project$Main$ImportFile),
		$author$project$SurveyLogic$uuidGenerator);
};
var $author$project$Main$updateImport = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				return A2(
					$author$project$Main$withCmd,
					A2(
						$elm$file$File$Select$file,
						_List_fromArray(
							['application/json', '.json', 'text/plain']),
						A2($elm$core$Basics$composeR, $author$project$Main$GotJsonFile, $author$project$Main$ImportFile)),
					model);
			case 1:
				var text = msg.a;
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{
							n: {r: text, y: $elm$core$Maybe$Nothing}
						}));
			case 2:
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{
							n: {r: '', y: $elm$core$Maybe$Nothing}
						}));
			case 3:
				return A2($author$project$Main$navigateTo, $author$project$Types$HomePage, model);
			default:
				return A2(
					$author$project$Main$withCmd,
					$author$project$Main$generateImportIdCmd(model.n.r),
					model);
		}
	});
var $author$project$Ports$saveSettings = _Platform_outgoingPort('saveSettings', $elm$core$Basics$identity);
var $author$project$Codec$encodeSettings = function (settings) {
	return $elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'theme',
				$elm$json$Json$Encode$string(
					function () {
						var _v0 = settings.bl;
						if (!_v0) {
							return 'light';
						} else {
							return 'dark';
						}
					}())),
				_Utils_Tuple2(
				'fontSize',
				$elm$json$Json$Encode$string(
					function () {
						var _v1 = settings.bu;
						switch (_v1) {
							case 0:
								return 'small';
							case 1:
								return 'medium';
							default:
								return 'large';
						}
					}())),
				_Utils_Tuple2(
				'defaultExportMode',
				$elm$json$Json$Encode$string(
					function () {
						var _v2 = settings.Y;
						switch (_v2) {
							case 0:
								return 'compact_prompt';
							case 1:
								return 'full_prompt';
							default:
								return 'json_only';
						}
					}()))
			]));
};
var $author$project$Main$saveUpdatedSettings = function (model) {
	return _Utils_Tuple2(
		model,
		$author$project$Ports$saveSettings(
			$author$project$Codec$encodeSettings(model.g)));
};
var $author$project$Main$updateSettings = F2(
	function (msg, model) {
		var current = model.g;
		switch (msg.$) {
			case 0:
				var theme = msg.a;
				return $author$project$Main$saveUpdatedSettings(
					_Utils_update(
						model,
						{
							g: _Utils_update(
								current,
								{bl: theme})
						}));
			case 1:
				var fontSize = msg.a;
				return $author$project$Main$saveUpdatedSettings(
					_Utils_update(
						model,
						{
							g: _Utils_update(
								current,
								{bu: fontSize})
						}));
			default:
				var mode = msg.a;
				return $author$project$Main$saveUpdatedSettings(
					_Utils_update(
						model,
						{
							g: _Utils_update(
								current,
								{Y: mode})
						}));
		}
	});
var $author$project$Main$updateUi = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var page = msg.a;
				return A2($author$project$Main$navigateTo, page, model);
			case 1:
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{D: $elm$core$Maybe$Nothing}));
			case 2:
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{A: $elm$core$Maybe$Nothing}));
			case 3:
				var homeMsg = msg.a;
				return A2($author$project$Main$updateHome, homeMsg, model);
			case 4:
				var importMsg = msg.a;
				return A2($author$project$Main$updateImport, importMsg, model);
			case 5:
				var answerMsg = msg.a;
				return A2($author$project$Main$updateAnswer, answerMsg, model);
			case 6:
				var listMsg = msg.a;
				return A2($author$project$Main$updateList, listMsg, model);
			case 7:
				var exportMsg = msg.a;
				return A2($author$project$Main$updateExport, exportMsg, model);
			case 8:
				var settingsMsg = msg.a;
				return A2($author$project$Main$updateSettings, settingsMsg, model);
			default:
				var guideMsg = msg.a;
				return A2($author$project$Main$updateGuide, guideMsg, model);
		}
	});
var $author$project$Main$AutoDismissToast = function (a) {
	return {$: 6, a: a};
};
var $author$project$Main$focusMemoInputCmd = $author$project$Main$focusElementCmd('answer-memo-input');
var $author$project$Main$getAt = F2(
	function (idx, xs) {
		return $elm$core$List$head(
			A2($elm$core$List$drop, idx, xs));
	});
var $author$project$Main$toZeroBasedIndex = function (n) {
	return ((n >= 1) && (n <= 9)) ? $elm$core$Maybe$Just(n - 1) : $elm$core$Maybe$Nothing;
};
var $author$project$Main$parseDigitChoiceIndex = function (key) {
	return A2(
		$elm$core$Maybe$andThen,
		$author$project$Main$toZeroBasedIndex,
		$elm$core$String$toInt(key));
};
var $author$project$Main$handleFormatShortcutKey = F4(
	function (lowerKey, sid, question, model) {
		var _v0 = question.bp;
		switch (_v0.$) {
			case 1:
				var options = _v0.a;
				var _v1 = $author$project$Main$parseDigitChoiceIndex(lowerKey);
				if (!_v1.$) {
					var optIdx = _v1.a;
					var _v2 = A2($author$project$Main$getAt, optIdx, options);
					if (!_v2.$) {
						var opt = _v2.a;
						return A4(
							$author$project$Main$saveQuestionUpdate,
							sid,
							question.d,
							$author$project$SurveyLogic$applySingleChoice(opt),
							model);
					} else {
						return $author$project$Main$withNoCmd(model);
					}
				} else {
					return $author$project$Main$withNoCmd(model);
				}
			case 2:
				var options = _v0.a;
				var _v3 = $author$project$Main$parseDigitChoiceIndex(lowerKey);
				if (!_v3.$) {
					var optIdx = _v3.a;
					var _v4 = A2($author$project$Main$getAt, optIdx, options);
					if (!_v4.$) {
						var opt = _v4.a;
						return A4(
							$author$project$Main$saveQuestionUpdate,
							sid,
							question.d,
							$author$project$SurveyLogic$toggleMultipleOption(opt),
							model);
					} else {
						return $author$project$Main$withNoCmd(model);
					}
				} else {
					return $author$project$Main$withNoCmd(model);
				}
			case 4:
				return ((lowerKey === '1') || (lowerKey === 'y')) ? A4(
					$author$project$Main$saveQuestionUpdate,
					sid,
					question.d,
					$author$project$SurveyLogic$applyBooleanAnswer(true),
					model) : (((lowerKey === '2') || (lowerKey === 'n')) ? A4(
					$author$project$Main$saveQuestionUpdate,
					sid,
					question.d,
					$author$project$SurveyLogic$applyBooleanAnswer(false),
					model) : $author$project$Main$withNoCmd(model));
			default:
				return $author$project$Main$withNoCmd(model);
		}
	});
var $author$project$Main$dispatchAnswerKey = F6(
	function (info, sid, idx, totalCount, question, model) {
		var lowerKey = $elm$core$String$toLower(info.l);
		var goPrev = function (_v1) {
			return (idx > 0) ? A2(
				$author$project$Main$navigateTo,
				A2($author$project$Types$AnswerPage, sid, idx - 1),
				model) : $author$project$Main$withNoCmd(model);
		};
		var goNext = function (_v0) {
			return (_Utils_cmp(idx, totalCount - 1) > -1) ? A2(
				$author$project$Main$navigateTo,
				A2($author$project$Types$ExportPage, sid, model.g.Y),
				model) : A2(
				$author$project$Main$navigateTo,
				A2($author$project$Types$AnswerPage, sid, idx + 1),
				model);
		};
		var noMod = (!info._) && ((!info.ab) && (!info.x));
		return info.a8 ? ((info.l === 'Escape') ? A2($author$project$Main$withCmd, $author$project$Main$focusAnswerInputCmd, model) : ((info.x && (info.l === 'ArrowLeft')) ? goPrev(0) : ((info.x && (info.l === 'ArrowRight')) ? goNext(0) : (((info._ || info.ab) && (info.aq && (info.l === 'Enter'))) ? goPrev(0) : ((info.x && (lowerKey === 'x')) ? A4(
			$author$project$Main$saveQuestionUpdate,
			sid,
			question.d,
			$author$project$SurveyLogic$toggleQuestionStatus(2),
			model) : ((info.x && (lowerKey === 'u')) ? A3($author$project$Main$goToNextUnanswered, sid, idx, model) : ((info.x && (lowerKey === 'm')) ? A2($author$project$Main$withCmd, $author$project$Main$focusMemoInputCmd, model) : $author$project$Main$withNoCmd(model)))))))) : (((info._ || info.ab) && (info.aq && (info.l === 'Enter'))) ? goPrev(0) : (((info._ || info.ab) && (info.l === 'Enter')) ? goNext(0) : ((info.x && (info.l === 'ArrowLeft')) ? goPrev(0) : ((info.x && (info.l === 'ArrowRight')) ? goNext(0) : ((noMod && (info.l === 'ArrowLeft')) ? goPrev(0) : ((noMod && (info.l === 'ArrowRight')) ? goNext(0) : ((noMod && ((!info.a1) && (info.l === 'Enter'))) ? goNext(0) : ((noMod && (lowerKey === 'x')) ? A4(
			$author$project$Main$saveQuestionUpdate,
			sid,
			question.d,
			$author$project$SurveyLogic$toggleQuestionStatus(2),
			model) : ((noMod && (lowerKey === 'u')) ? A3($author$project$Main$goToNextUnanswered, sid, idx, model) : ((noMod && (lowerKey === 'c')) ? A4(
			$author$project$Main$saveQuestionUpdate,
			sid,
			question.d,
			$author$project$SurveyLogic$clearQuestionAnswer,
			_Utils_update(
				model,
				{
					h: $author$project$View$Answer$NumberDraft('')
				})) : ((noMod && (lowerKey === 'm')) ? A2($author$project$Main$withCmd, $author$project$Main$focusMemoInputCmd, model) : (noMod ? A4($author$project$Main$handleFormatShortcutKey, lowerKey, sid, question, model) : $author$project$Main$withNoCmd(model)))))))))))));
	});
var $author$project$Main$handleAnswerKeyDown = F2(
	function (info, model) {
		var _v0 = _Utils_Tuple2(model.o, model.j);
		if ((_v0.a.$ === 2) && (!_v0.b.$)) {
			var _v1 = _v0.a;
			var sid = _v1.a;
			var idx = _v1.b;
			var _v2 = _v0.b;
			var _v3 = A2($author$project$SurveyLogic$findSurvey, sid, model.a);
			if (_v3.$ === 1) {
				return $author$project$Main$withNoCmd(model);
			} else {
				var survey = _v3.a;
				var totalCount = $elm$core$List$length(survey.U);
				var safeIdx = A3(
					$elm$core$Basics$clamp,
					0,
					A2($elm$core$Basics$max, 0, totalCount - 1),
					idx);
				var _v4 = A2($author$project$SurveyLogic$getQuestionAt, safeIdx, survey.U);
				if (_v4.$ === 1) {
					return $author$project$Main$withNoCmd(model);
				} else {
					var question = _v4.a;
					return A6($author$project$Main$dispatchAnswerKey, info, survey.d, safeIdx, totalCount, question, model);
				}
			}
		} else {
			return $author$project$Main$withNoCmd(model);
		}
	});
var $author$project$Main$updateSystem = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				return $author$project$Main$withNoCmd(model);
			case 1:
				var zone = msg.a;
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{af: zone}));
			case 2:
				var posix = msg.a;
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{
							G: $elm$time$Time$posixToMillis(posix)
						}));
			case 3:
				var posix = msg.a;
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{
							G: $elm$time$Time$posixToMillis(posix)
						}));
			case 4:
				var err = msg.a;
				return $author$project$Main$withNoCmd(
					_Utils_update(
						model,
						{
							D: $elm$core$Maybe$Just(err)
						}));
			case 5:
				var text = msg.a;
				if (A2($elm$core$String$contains, 'コピー', text)) {
					return $author$project$Main$withNoCmd(model);
				} else {
					var nextId = model.al + 1;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								A: $elm$core$Maybe$Just(
									{d: nextId, at: text}),
								al: nextId
							}),
						A2(
							$elm$core$Task$perform,
							$elm$core$Basics$always(
								$author$project$Main$System(
									$author$project$Main$AutoDismissToast(nextId))),
							$elm$core$Process$sleep(2800)));
				}
			case 6:
				var targetId = msg.a;
				var _v1 = model.A;
				if (!_v1.$) {
					var active = _v1.a;
					return _Utils_eq(active.d, targetId) ? $author$project$Main$withNoCmd(
						_Utils_update(
							model,
							{A: $elm$core$Maybe$Nothing})) : $author$project$Main$withNoCmd(model);
				} else {
					return $author$project$Main$withNoCmd(model);
				}
			case 7:
				var targetId = msg.a;
				var _v2 = model.C;
				if (!_v2.$) {
					var active = _v2.a;
					return _Utils_eq(active.d, targetId) ? $author$project$Main$withNoCmd(
						_Utils_update(
							model,
							{C: $elm$core$Maybe$Nothing})) : $author$project$Main$withNoCmd(model);
				} else {
					return $author$project$Main$withNoCmd(model);
				}
			default:
				var info = msg.a;
				return A2($author$project$Main$handleAnswerKeyDown, info, model);
		}
	});
var $elm$file$File$toString = _File_toString;
var $author$project$Main$GotJsonFileContent = function (a) {
	return {$: 1, a: a};
};
var $author$project$SurveyLogic$resolveSurveyId = F3(
	function (generatedId, existingSurveys, survey) {
		return A2(
			$elm$core$List$any,
			function (s) {
				return _Utils_eq(s.d, survey.d);
			},
			existingSurveys) ? _Utils_update(
			survey,
			{d: generatedId}) : survey;
	});
var $author$project$SurveyLogic$ensureTimestamps = F2(
	function (nowMillis, survey) {
		var created = (!survey.bw) ? nowMillis : survey.bw;
		return _Utils_update(
			survey,
			{bw: created, bx: nowMillis});
	});
var $elm$json$Json$Decode$decodeString = _Json_runOnString;
var $elm$core$Dict$RBEmpty_elm_builtin = {$: -2};
var $elm$core$Dict$empty = $elm$core$Dict$RBEmpty_elm_builtin;
var $elm$core$Set$Set_elm_builtin = $elm$core$Basics$identity;
var $elm$core$Set$empty = $elm$core$Dict$empty;
var $elm$core$Dict$Black = 1;
var $elm$core$Dict$Red = 0;
var $elm$core$Dict$RBNode_elm_builtin = F5(
	function (a, b, c, d, e) {
		return {$: -1, a: a, b: b, c: c, d: d, e: e};
	});
var $elm$core$Dict$balance = F5(
	function (color, key, value, left, right) {
		if ((right.$ === -1) && (!right.a)) {
			var _v1 = right.a;
			var rK = right.b;
			var rV = right.c;
			var rLeft = right.d;
			var rRight = right.e;
			if ((left.$ === -1) && (!left.a)) {
				var _v3 = left.a;
				var lK = left.b;
				var lV = left.c;
				var lLeft = left.d;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					key,
					value,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					rK,
					rV,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, left, rLeft),
					rRight);
			}
		} else {
			if ((((left.$ === -1) && (!left.a)) && (left.d.$ === -1)) && (!left.d.a)) {
				var _v5 = left.a;
				var lK = left.b;
				var lV = left.c;
				var _v6 = left.d;
				var _v7 = _v6.a;
				var llK = _v6.b;
				var llV = _v6.c;
				var llLeft = _v6.d;
				var llRight = _v6.e;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					lK,
					lV,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, llK, llV, llLeft, llRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, key, value, lRight, right));
			} else {
				return A5($elm$core$Dict$RBNode_elm_builtin, color, key, value, left, right);
			}
		}
	});
var $elm$core$Basics$compare = _Utils_compare;
var $elm$core$Dict$insertHelp = F3(
	function (key, value, dict) {
		if (dict.$ === -2) {
			return A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, $elm$core$Dict$RBEmpty_elm_builtin, $elm$core$Dict$RBEmpty_elm_builtin);
		} else {
			var nColor = dict.a;
			var nKey = dict.b;
			var nValue = dict.c;
			var nLeft = dict.d;
			var nRight = dict.e;
			var _v1 = A2($elm$core$Basics$compare, key, nKey);
			switch (_v1) {
				case 0:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						A3($elm$core$Dict$insertHelp, key, value, nLeft),
						nRight);
				case 1:
					return A5($elm$core$Dict$RBNode_elm_builtin, nColor, nKey, value, nLeft, nRight);
				default:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						nLeft,
						A3($elm$core$Dict$insertHelp, key, value, nRight));
			}
		}
	});
var $elm$core$Dict$insert = F3(
	function (key, value, dict) {
		var _v0 = A3($elm$core$Dict$insertHelp, key, value, dict);
		if ((_v0.$ === -1) && (!_v0.a)) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, 1, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $elm$core$Set$insert = F2(
	function (key, _v0) {
		var dict = _v0;
		return A3($elm$core$Dict$insert, key, 0, dict);
	});
var $elm$core$Dict$get = F2(
	function (targetKey, dict) {
		get:
		while (true) {
			if (dict.$ === -2) {
				return $elm$core$Maybe$Nothing;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var _v1 = A2($elm$core$Basics$compare, targetKey, key);
				switch (_v1) {
					case 0:
						var $temp$targetKey = targetKey,
							$temp$dict = left;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
					case 1:
						return $elm$core$Maybe$Just(value);
					default:
						var $temp$targetKey = targetKey,
							$temp$dict = right;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
				}
			}
		}
	});
var $elm$core$Dict$member = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$get, key, dict);
		if (!_v0.$) {
			return true;
		} else {
			return false;
		}
	});
var $elm$core$Set$member = F2(
	function (key, _v0) {
		var dict = _v0;
		return A2($elm$core$Dict$member, key, dict);
	});
var $author$project$Codec$validateUniqueIds = function (survey) {
	var checkDup = F2(
		function (q, _v1) {
			var seen = _v1.a;
			var dups = _v1.b;
			return A2($elm$core$Set$member, q.d, seen) ? _Utils_Tuple2(
				seen,
				A2($elm$core$List$cons, q.d, dups)) : _Utils_Tuple2(
				A2($elm$core$Set$insert, q.d, seen),
				dups);
		});
	var _v0 = A3(
		$elm$core$List$foldl,
		checkDup,
		_Utils_Tuple2($elm$core$Set$empty, _List_Nil),
		survey.U);
	var duplicates = _v0.b;
	return $elm$core$List$isEmpty(survey.U) ? $elm$core$Result$Err('質問一覧（questions）が0件です。少なくとも1つ以上の質問を含めてください。') : ($elm$core$List$isEmpty(duplicates) ? $elm$core$Result$Ok(survey) : $elm$core$Result$Err(
		'質問IDが重複しています: ' + A2(
			$elm$core$String$join,
			', ',
			$elm$core$List$reverse(duplicates))));
};
var $elm$core$String$endsWith = _String_endsWith;
var $elm$core$String$dropRight = F2(
	function (n, string) {
		return (n < 1) ? string : A3($elm$core$String$slice, 0, -n, string);
	});
var $author$project$Codec$stripMarkdownCodeBlock = function (raw) {
	var trimmed = $elm$core$String$trim(raw);
	var withoutOpening = function () {
		if (A2($elm$core$String$startsWith, '```', trimmed)) {
			var _v0 = A2($elm$core$String$indexes, '\u000A', trimmed);
			if (_v0.b) {
				var firstNewline = _v0.a;
				return A2($elm$core$String$dropLeft, firstNewline + 1, trimmed);
			} else {
				return A2($elm$core$String$dropLeft, 3, trimmed);
			}
		} else {
			return trimmed;
		}
	}();
	var trimmedAfterOpen = $elm$core$String$trim(withoutOpening);
	return A2($elm$core$String$endsWith, '```', trimmedAfterOpen) ? $elm$core$String$trim(
		A2($elm$core$String$dropRight, 3, trimmedAfterOpen)) : trimmedAfterOpen;
};
var $author$project$Codec$decodeExternalSurvey = F3(
	function (nowMillis, fallbackId, rawText) {
		var cleaned = $author$project$Codec$stripMarkdownCodeBlock(rawText);
		if ($elm$core$String$isEmpty(cleaned)) {
			return $elm$core$Result$Err('入力データが空です。JSONを入力してください。');
		} else {
			var _v0 = A2(
				$elm$json$Json$Decode$decodeString,
				$author$project$Codec$surveyDecoder(
					$elm$core$Maybe$Just(
						_Utils_Tuple2(nowMillis, fallbackId))),
				cleaned);
			if (_v0.$ === 1) {
				var err = _v0.a;
				return $elm$core$Result$Err(
					'JSONの解析に失敗しました:\u000A' + $elm$json$Json$Decode$errorToString(err));
			} else {
				var survey = _v0.a;
				return $author$project$Codec$validateUniqueIds(survey);
			}
		}
	});
var $author$project$Main$importDecodedSurvey = F3(
	function (rawText, newId, model) {
		var _v0 = A3($author$project$Codec$decodeExternalSurvey, model.G, newId, rawText);
		if (_v0.$ === 1) {
			var errMsg = _v0.a;
			var form = model.n;
			return $author$project$Main$withNoCmd(
				_Utils_update(
					model,
					{
						n: _Utils_update(
							form,
							{
								y: $elm$core$Maybe$Just(errMsg)
							})
					}));
		} else {
			var survey = _v0.a;
			var finalSurvey = A2(
				$author$project$SurveyLogic$ensureTimestamps,
				model.G,
				A3($author$project$SurveyLogic$resolveSurveyId, newId, model.a, survey));
			var firstIdx = $author$project$SurveyLogic$firstUnansweredIndex(finalSurvey.U);
			var nextModel = A3(
				$author$project$Main$syncDraftByIndex,
				finalSurvey.d,
				firstIdx,
				_Utils_update(
					model,
					{
						o: A2($author$project$Types$AnswerPage, finalSurvey.d, firstIdx),
						A: $elm$core$Maybe$Nothing,
						a: A2($elm$core$List$cons, finalSurvey, model.a),
						u: '',
						n: {r: '', y: $elm$core$Maybe$Nothing}
					}));
			return _Utils_Tuple2(
				nextModel,
				$elm$core$Platform$Cmd$batch(
					_List_fromArray(
						[
							$author$project$Ports$saveSurvey(
							$author$project$Codec$encodeSurvey(finalSurvey)),
							$author$project$Main$focusAnswerInputCmd
						])));
		}
	});
var $author$project$Main$updateImportFile = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var file = msg.a;
				return _Utils_Tuple2(
					model,
					A2(
						$elm$core$Task$perform,
						A2($elm$core$Basics$composeR, $author$project$Main$GotJsonFileContent, $author$project$Main$ImportFile),
						$elm$file$File$toString(file)));
			case 1:
				var content = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							n: {r: content, y: $elm$core$Maybe$Nothing}
						}),
					$author$project$Main$generateImportIdCmd(content));
			default:
				var rawText = msg.a;
				var newId = msg.b;
				return A3($author$project$Main$importDecodedSurvey, rawText, newId, model);
		}
	});
var $author$project$Main$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var systemMsg = msg.a;
				return A2($author$project$Main$updateSystem, systemMsg, model);
			case 1:
				var fileMsg = msg.a;
				return A2($author$project$Main$updateImportFile, fileMsg, model);
			default:
				var uiMsg = msg.a;
				return A2($author$project$Main$updateUi, uiMsg, model);
		}
	});
var $elm$browser$Browser$element = _Browser_element;
var $author$project$Main$Tick = function (a) {
	return {$: 3, a: a};
};
var $elm$core$Platform$Sub$batch = _Platform_batch;
var $elm$time$Time$Every = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$time$Time$State = F2(
	function (taggers, processes) {
		return {a$: taggers, a7: processes};
	});
var $elm$time$Time$init = $elm$core$Task$succeed(
	A2($elm$time$Time$State, $elm$core$Dict$empty, $elm$core$Dict$empty));
var $elm$core$Process$kill = _Scheduler_kill;
var $elm$core$Dict$foldl = F3(
	function (func, acc, dict) {
		foldl:
		while (true) {
			if (dict.$ === -2) {
				return acc;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldl, func, acc, left)),
					$temp$dict = right;
				func = $temp$func;
				acc = $temp$acc;
				dict = $temp$dict;
				continue foldl;
			}
		}
	});
var $elm$core$Dict$merge = F6(
	function (leftStep, bothStep, rightStep, leftDict, rightDict, initialResult) {
		var stepState = F3(
			function (rKey, rValue, _v0) {
				stepState:
				while (true) {
					var list = _v0.a;
					var result = _v0.b;
					if (!list.b) {
						return _Utils_Tuple2(
							list,
							A3(rightStep, rKey, rValue, result));
					} else {
						var _v2 = list.a;
						var lKey = _v2.a;
						var lValue = _v2.b;
						var rest = list.b;
						if (_Utils_cmp(lKey, rKey) < 0) {
							var $temp$rKey = rKey,
								$temp$rValue = rValue,
								$temp$_v0 = _Utils_Tuple2(
								rest,
								A3(leftStep, lKey, lValue, result));
							rKey = $temp$rKey;
							rValue = $temp$rValue;
							_v0 = $temp$_v0;
							continue stepState;
						} else {
							if (_Utils_cmp(lKey, rKey) > 0) {
								return _Utils_Tuple2(
									list,
									A3(rightStep, rKey, rValue, result));
							} else {
								return _Utils_Tuple2(
									rest,
									A4(bothStep, lKey, lValue, rValue, result));
							}
						}
					}
				}
			});
		var _v3 = A3(
			$elm$core$Dict$foldl,
			stepState,
			_Utils_Tuple2(
				$elm$core$Dict$toList(leftDict),
				initialResult),
			rightDict);
		var leftovers = _v3.a;
		var intermediateResult = _v3.b;
		return A3(
			$elm$core$List$foldl,
			F2(
				function (_v4, result) {
					var k = _v4.a;
					var v = _v4.b;
					return A3(leftStep, k, v, result);
				}),
			intermediateResult,
			leftovers);
	});
var $elm$time$Time$addMySub = F2(
	function (_v0, state) {
		var interval = _v0.a;
		var tagger = _v0.b;
		var _v1 = A2($elm$core$Dict$get, interval, state);
		if (_v1.$ === 1) {
			return A3(
				$elm$core$Dict$insert,
				interval,
				_List_fromArray(
					[tagger]),
				state);
		} else {
			var taggers = _v1.a;
			return A3(
				$elm$core$Dict$insert,
				interval,
				A2($elm$core$List$cons, tagger, taggers),
				state);
		}
	});
var $elm$core$Process$spawn = _Scheduler_spawn;
var $elm$core$Platform$sendToSelf = _Platform_sendToSelf;
var $elm$time$Time$setInterval = _Time_setInterval;
var $elm$time$Time$spawnHelp = F3(
	function (router, intervals, processes) {
		if (!intervals.b) {
			return $elm$core$Task$succeed(processes);
		} else {
			var interval = intervals.a;
			var rest = intervals.b;
			var spawnTimer = $elm$core$Process$spawn(
				A2(
					$elm$time$Time$setInterval,
					interval,
					A2($elm$core$Platform$sendToSelf, router, interval)));
			var spawnRest = function (id) {
				return A3(
					$elm$time$Time$spawnHelp,
					router,
					rest,
					A3($elm$core$Dict$insert, interval, id, processes));
			};
			return A2($elm$core$Task$andThen, spawnRest, spawnTimer);
		}
	});
var $elm$time$Time$onEffects = F3(
	function (router, subs, _v0) {
		var processes = _v0.a7;
		var newTaggers = A3($elm$core$List$foldl, $elm$time$Time$addMySub, $elm$core$Dict$empty, subs);
		var rightStep = F3(
			function (_v6, id, _v7) {
				var spawns = _v7.a;
				var existing = _v7.b;
				var kills = _v7.c;
				return _Utils_Tuple3(
					spawns,
					existing,
					A2(
						$elm$core$Task$andThen,
						function (_v5) {
							return kills;
						},
						$elm$core$Process$kill(id)));
			});
		var leftStep = F3(
			function (interval, taggers, _v4) {
				var spawns = _v4.a;
				var existing = _v4.b;
				var kills = _v4.c;
				return _Utils_Tuple3(
					A2($elm$core$List$cons, interval, spawns),
					existing,
					kills);
			});
		var bothStep = F4(
			function (interval, taggers, id, _v3) {
				var spawns = _v3.a;
				var existing = _v3.b;
				var kills = _v3.c;
				return _Utils_Tuple3(
					spawns,
					A3($elm$core$Dict$insert, interval, id, existing),
					kills);
			});
		var _v1 = A6(
			$elm$core$Dict$merge,
			leftStep,
			bothStep,
			rightStep,
			newTaggers,
			processes,
			_Utils_Tuple3(
				_List_Nil,
				$elm$core$Dict$empty,
				$elm$core$Task$succeed(0)));
		var spawnList = _v1.a;
		var existingDict = _v1.b;
		var killTask = _v1.c;
		return A2(
			$elm$core$Task$andThen,
			function (newProcesses) {
				return $elm$core$Task$succeed(
					A2($elm$time$Time$State, newTaggers, newProcesses));
			},
			A2(
				$elm$core$Task$andThen,
				function (_v2) {
					return A3($elm$time$Time$spawnHelp, router, spawnList, existingDict);
				},
				killTask));
	});
var $elm$time$Time$onSelfMsg = F3(
	function (router, interval, state) {
		var _v0 = A2($elm$core$Dict$get, interval, state.a$);
		if (_v0.$ === 1) {
			return $elm$core$Task$succeed(state);
		} else {
			var taggers = _v0.a;
			var tellTaggers = function (time) {
				return $elm$core$Task$sequence(
					A2(
						$elm$core$List$map,
						function (tagger) {
							return A2(
								$elm$core$Platform$sendToApp,
								router,
								tagger(time));
						},
						taggers));
			};
			return A2(
				$elm$core$Task$andThen,
				function (_v1) {
					return $elm$core$Task$succeed(state);
				},
				A2($elm$core$Task$andThen, tellTaggers, $elm$time$Time$now));
		}
	});
var $elm$time$Time$subMap = F2(
	function (f, _v0) {
		var interval = _v0.a;
		var tagger = _v0.b;
		return A2(
			$elm$time$Time$Every,
			interval,
			A2($elm$core$Basics$composeL, f, tagger));
	});
_Platform_effectManagers['Time'] = _Platform_createManager($elm$time$Time$init, $elm$time$Time$onEffects, $elm$time$Time$onSelfMsg, 0, $elm$time$Time$subMap);
var $elm$time$Time$subscription = _Platform_leaf('Time');
var $elm$time$Time$every = F2(
	function (interval, tagger) {
		return $elm$time$Time$subscription(
			A2($elm$time$Time$Every, interval, tagger));
	});
var $author$project$Ports$onToast = _Platform_incomingPort('onToast', $elm$json$Json$Decode$string);
var $author$project$Main$GotToast = function (a) {
	return {$: 5, a: a};
};
var $elm$browser$Browser$Events$MySub = F3(
	function (a, b, c) {
		return {$: 0, a: a, b: b, c: c};
	});
var $elm$browser$Browser$Events$State = F2(
	function (subs, pids) {
		return {aK: pids, aL: subs};
	});
var $elm$browser$Browser$Events$init = $elm$core$Task$succeed(
	A2($elm$browser$Browser$Events$State, _List_Nil, $elm$core$Dict$empty));
var $elm$browser$Browser$Events$Event = F2(
	function (key, event) {
		return {l: key, aO: event};
	});
var $elm$browser$Browser$Events$spawn = F3(
	function (router, key, _v0) {
		var node = _v0.a;
		var name = _v0.b;
		var actualNode = function () {
			if (!node) {
				return _Browser_doc;
			} else {
				return _Browser_window;
			}
		}();
		return A2(
			$elm$core$Task$map,
			function (value) {
				return _Utils_Tuple2(key, value);
			},
			A3(
				_Browser_on,
				actualNode,
				name,
				function (event) {
					return A2(
						$elm$core$Platform$sendToSelf,
						router,
						A2($elm$browser$Browser$Events$Event, key, event));
				}));
	});
var $elm$core$Dict$union = F2(
	function (t1, t2) {
		return A3($elm$core$Dict$foldl, $elm$core$Dict$insert, t2, t1);
	});
var $elm$browser$Browser$Events$nodeToKey = function (node) {
	if (!node) {
		return 'd_';
	} else {
		return 'w_';
	}
};
var $elm$browser$Browser$Events$addKey = function (sub) {
	var node = sub.a;
	var name = sub.b;
	return _Utils_Tuple2(
		_Utils_ap(
			$elm$browser$Browser$Events$nodeToKey(node),
			name),
		sub);
};
var $elm$core$Dict$fromList = function (assocs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, dict) {
				var key = _v0.a;
				var value = _v0.b;
				return A3($elm$core$Dict$insert, key, value, dict);
			}),
		$elm$core$Dict$empty,
		assocs);
};
var $elm$browser$Browser$Events$onEffects = F3(
	function (router, subs, state) {
		var stepRight = F3(
			function (key, sub, _v6) {
				var deads = _v6.a;
				var lives = _v6.b;
				var news = _v6.c;
				return _Utils_Tuple3(
					deads,
					lives,
					A2(
						$elm$core$List$cons,
						A3($elm$browser$Browser$Events$spawn, router, key, sub),
						news));
			});
		var stepLeft = F3(
			function (_v4, pid, _v5) {
				var deads = _v5.a;
				var lives = _v5.b;
				var news = _v5.c;
				return _Utils_Tuple3(
					A2($elm$core$List$cons, pid, deads),
					lives,
					news);
			});
		var stepBoth = F4(
			function (key, pid, _v2, _v3) {
				var deads = _v3.a;
				var lives = _v3.b;
				var news = _v3.c;
				return _Utils_Tuple3(
					deads,
					A3($elm$core$Dict$insert, key, pid, lives),
					news);
			});
		var newSubs = A2($elm$core$List$map, $elm$browser$Browser$Events$addKey, subs);
		var _v0 = A6(
			$elm$core$Dict$merge,
			stepLeft,
			stepBoth,
			stepRight,
			state.aK,
			$elm$core$Dict$fromList(newSubs),
			_Utils_Tuple3(_List_Nil, $elm$core$Dict$empty, _List_Nil));
		var deadPids = _v0.a;
		var livePids = _v0.b;
		var makeNewPids = _v0.c;
		return A2(
			$elm$core$Task$andThen,
			function (pids) {
				return $elm$core$Task$succeed(
					A2(
						$elm$browser$Browser$Events$State,
						newSubs,
						A2(
							$elm$core$Dict$union,
							livePids,
							$elm$core$Dict$fromList(pids))));
			},
			A2(
				$elm$core$Task$andThen,
				function (_v1) {
					return $elm$core$Task$sequence(makeNewPids);
				},
				$elm$core$Task$sequence(
					A2($elm$core$List$map, $elm$core$Process$kill, deadPids))));
	});
var $elm$browser$Browser$Events$onSelfMsg = F3(
	function (router, _v0, state) {
		var event = _v0.aO;
		var key = _v0.l;
		var toMessage = function (_v2) {
			var subKey = _v2.a;
			var _v3 = _v2.b;
			var node = _v3.a;
			var name = _v3.b;
			var decoder = _v3.c;
			return _Utils_eq(subKey, key) ? A2(_Browser_decodeEvent, decoder, event) : $elm$core$Maybe$Nothing;
		};
		var messages = A2($elm$core$List$filterMap, toMessage, state.aL);
		return A2(
			$elm$core$Task$andThen,
			function (_v1) {
				return $elm$core$Task$succeed(state);
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Platform$sendToApp(router),
					messages)));
	});
var $elm$browser$Browser$Events$subMap = F2(
	function (func, _v0) {
		var node = _v0.a;
		var name = _v0.b;
		var decoder = _v0.c;
		return A3(
			$elm$browser$Browser$Events$MySub,
			node,
			name,
			A2($elm$json$Json$Decode$map, func, decoder));
	});
_Platform_effectManagers['Browser.Events'] = _Platform_createManager($elm$browser$Browser$Events$init, $elm$browser$Browser$Events$onEffects, $elm$browser$Browser$Events$onSelfMsg, 0, $elm$browser$Browser$Events$subMap);
var $elm$browser$Browser$Events$subscription = _Platform_leaf('Browser.Events');
var $elm$browser$Browser$Events$on = F3(
	function (node, name, decoder) {
		return $elm$browser$Browser$Events$subscription(
			A3($elm$browser$Browser$Events$MySub, node, name, decoder));
	});
var $elm$browser$Browser$Events$Document = 0;
var $elm$browser$Browser$Events$onKeyDown = A2($elm$browser$Browser$Events$on, 0, 'keydown');
var $author$project$Main$AnswerKeyDown = function (a) {
	return {$: 8, a: a};
};
var $author$project$Ports$onStorageError = _Platform_incomingPort('onStorageError', $elm$json$Json$Decode$string);
var $author$project$Main$GotStorageError = function (a) {
	return {$: 4, a: a};
};
var $author$project$Main$KeyEventInfo = F7(
	function (key, ctrl, meta, alt, shift, isTextInput, isButton) {
		return {x: alt, l: key, _: ctrl, ab: meta, aq: shift, a1: isButton, a8: isTextInput};
	});
var $elm$core$String$toUpper = _String_toUpper;
var $author$project$Main$isButtonDecoder = A2(
	$elm$json$Json$Decode$map,
	function (tag) {
		return $elm$core$String$toUpper(tag) === 'BUTTON';
	},
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$at,
				_List_fromArray(
					['target', 'tagName']),
				$elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			])));
var $author$project$Main$isTextInputDecoder = A3(
	$elm$json$Json$Decode$map2,
	F2(
		function (tag, inputType) {
			var lowerType = $elm$core$String$toLower(inputType);
			var upperTag = $elm$core$String$toUpper(tag);
			return (upperTag === 'TEXTAREA') || ((upperTag === 'SELECT') || ((upperTag === 'INPUT') && A2(
				$elm$core$List$member,
				lowerType,
				_List_fromArray(
					['', 'text', 'number', 'search', 'email', 'url', 'password']))));
		}),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$at,
				_List_fromArray(
					['target', 'tagName']),
				$elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			])),
	$elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2(
				$elm$json$Json$Decode$at,
				_List_fromArray(
					['target', 'type']),
				$elm$json$Json$Decode$string),
				$elm$json$Json$Decode$succeed('')
			])));
var $author$project$Main$keyEventDecoder = A8(
	$elm$json$Json$Decode$map7,
	$author$project$Main$KeyEventInfo,
	A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string),
	A2($elm$json$Json$Decode$field, 'ctrlKey', $elm$json$Json$Decode$bool),
	A2($elm$json$Json$Decode$field, 'metaKey', $elm$json$Json$Decode$bool),
	A2($elm$json$Json$Decode$field, 'altKey', $elm$json$Json$Decode$bool),
	A2($elm$json$Json$Decode$field, 'shiftKey', $elm$json$Json$Decode$bool),
	$author$project$Main$isTextInputDecoder,
	$author$project$Main$isButtonDecoder);
var $author$project$Main$subscriptions = function (model) {
	var baseSubs = _List_fromArray(
		[
			$author$project$Ports$onStorageError(
			A2($elm$core$Basics$composeR, $author$project$Main$GotStorageError, $author$project$Main$System)),
			$author$project$Ports$onToast(
			A2($elm$core$Basics$composeR, $author$project$Main$GotToast, $author$project$Main$System)),
			A2(
			$elm$time$Time$every,
			5000,
			A2($elm$core$Basics$composeR, $author$project$Main$Tick, $author$project$Main$System))
		]);
	var keySub = function () {
		var _v0 = _Utils_Tuple2(model.o, model.j);
		if ((_v0.a.$ === 2) && (!_v0.b.$)) {
			var _v1 = _v0.a;
			var _v2 = _v0.b;
			return _List_fromArray(
				[
					$elm$browser$Browser$Events$onKeyDown(
					A2(
						$elm$json$Json$Decode$map,
						A2($elm$core$Basics$composeR, $author$project$Main$AnswerKeyDown, $author$project$Main$System),
						$author$project$Main$keyEventDecoder))
				]);
		} else {
			return _List_Nil;
		}
	}();
	return $elm$core$Platform$Sub$batch(
		_Utils_ap(baseSubs, keySub));
};
var $author$project$Main$main = $elm$browser$Browser$element(
	{bh: $author$project$Main$init, bj: $author$project$Main$view, bs: $author$project$Main$update, bF: $author$project$Main$subscriptions});
_Platform_export({'Main':{'init':$author$project$Main$main($elm$json$Json$Decode$value)(0)}});}(this));