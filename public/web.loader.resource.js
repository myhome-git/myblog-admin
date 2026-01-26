// eslint-disable-next-line no-var
var WebLoader = WebLoader || {};

(function(window, module){

	// eslint-disable-next-line no-underscore-dangle
	const _resourceArray = {

		'jquery': ['/jquery.1.9.1/jquery-1.9.1.min.js'],
		'jquery.1.8.3': ['/jquery.1.8.3/jquery-1.8.3.js'],
		'jquery.1.9.1': ['/jquery.1.9.1/jquery-1.9.1.min.js'],
		'jquery.mCustomScrollbar': [
			'/jquery.mCustom-Scrollbar/jquery.mCustomScrollbar.css',
			'/jquery.mCustom-Scrollbar/jquery.mCustomScrollbar.concat.min.js'
//			"/jquery.mCustom-Scrollbar/jquery.mCustomScrollbar.js"
		],
		'jquery.ztreev3': [
			'/jquery.zTree_v3/css/zTreeStyle/zTreeStyle.css',
			'/jquery.zTree_v3/jquery.bootstrap-ztree-style/bootstrapStyle.css',
			'/jquery.zTree_v3/js/jquery.ztree.all.min.js',
			'/jquery.zTree_v3/js/jquery.ztree.exhide.min.js'
		],
		'jquery.toastr': [
			'/jquery.toastr/toastr.min.css',
			'/jquery.toastr/toastr.min.js',
			'/jquery.toastr/toastr.config.js'
		],
		'xbase': [
			'/xbase/jquery.plus.iframe.js',
		],
	}

	module.add(_resourceArray)

})(window, WebLoader)
