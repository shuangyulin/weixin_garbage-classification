import Vue from 'vue';
//配置路由
import VueRouter from 'vue-router'
Vue.use(VueRouter);
//1.创建组件
import Index from '@/views/index'
import Home from '@/views/home'
import Login from '@/views/login'
import NotFound from '@/views/404'
import UpdatePassword from '@/views/update-password'
import pay from '@/views/pay'
import register from '@/views/register'
import center from '@/views/center'
import adminexam from '@/views/modules/exampaperlist/exam'
	import news from '@/views/modules/news/list'
	import aboutus from '@/views/modules/aboutus/list'
	import examfailrecord from '@/views/modules/examfailrecord/list'
	import discusslajizixun from '@/views/modules/discusslajizixun/list'
	import examquestion from '@/views/modules/examquestion/list'
	import exampaper from '@/views/modules/exampaper/list'
	import storeup from '@/views/modules/storeup/list'
	import lajifenlei from '@/views/modules/lajifenlei/list'
	import forum from '@/views/modules/forum/list'
	import forumtype from '@/views/modules/forumtype/list'
	import zhishifenlei from '@/views/modules/zhishifenlei/list'
	import paizhaoshibie from '@/views/modules/paizhaoshibie/list'
	import lajizixun from '@/views/modules/lajizixun/list'
	import yonghu from '@/views/modules/yonghu/list'
	import forumreport from '@/views/modules/forumreport/list'
	import messages from '@/views/modules/messages/list'
	import lajileixing from '@/views/modules/lajileixing/list'
	import zhandianhuishou from '@/views/modules/zhandianhuishou/list'
	import config from '@/views/modules/config/list'
	import examrecord from '@/views/modules/examrecord/list'
	import newstype from '@/views/modules/newstype/list'


//2.配置路由   注意：名字
export const routes = [{
	path: '/',
	name: '系统首页',
	component: Index,
	children: [{
		// 这里不设置值，是把main作为默认页面
		path: '/',
		name: '系统首页',
		component: Home,
		meta: {icon:'', title:'center', affix: true}
	}, {
		path: '/updatePassword',
		name: '修改密码',
		component: UpdatePassword,
		meta: {icon:'', title:'updatePassword'}
	}, {
		path: '/pay',
		name: '支付',
		component: pay,
		meta: {icon:'', title:'pay'}
	}, {
		path: '/center',
		name: '个人信息',
		component: center,
		meta: {icon:'', title:'center'}
	}
	,{
		path: '/news',
		name: '通知公告',
		component: news
	}
	,{
		path: '/aboutus',
		name: '关于我们',
		component: aboutus
	}
	,{
		path: '/examfailrecord',
		name: '错题本',
		component: examfailrecord
	}
	,{
		path: '/discusslajizixun',
		name: '垃圾资讯评论',
		component: discusslajizixun
	}
	,{
		path: '/examquestion',
		name: '试题管理',
		component: examquestion
	}
	,{
		path: '/exampaper',
		name: '试卷管理',
		component: exampaper
	}
	,{
		path: '/storeup',
		name: '我的收藏',
		component: storeup
	}
	,{
		path: '/lajifenlei',
		name: '垃圾分类',
		component: lajifenlei
	}
	,{
		path: '/forum',
		name: '社区论坛',
		component: forum
	}
	,{
		path: '/forumtype',
		name: '论坛分类',
		component: forumtype
	}
	,{
		path: '/zhishifenlei',
		name: '知识分类',
		component: zhishifenlei
	}
	,{
		path: '/paizhaoshibie',
		name: '拍照识别',
		component: paizhaoshibie
	}
	,{
		path: '/lajizixun',
		name: '垃圾资讯',
		component: lajizixun
	}
	,{
		path: '/yonghu',
		name: '用户',
		component: yonghu
	}
	,{
		path: '/forumreport',
		name: '举报记录',
		component: forumreport
	}
	,{
		path: '/messages',
		name: '意见反馈',
		component: messages
	}
	,{
		path: '/lajileixing',
		name: '垃圾类型',
		component: lajileixing
	}
	,{
		path: '/zhandianhuishou',
		name: '站点回收',
		component: zhandianhuishou
	}
	,{
		path: '/config',
		name: '轮播图管理',
		component: config
	}
	,{
		path: '/examrecord',
		name: '在线答题记录',
		component: examrecord
	}
	,{
		path: '/newstype',
		name: '通知公告分类',
		component: newstype
	}
	]
	},
	{
		path: '/adminexam',
		name: 'adminexam',
		component: adminexam,
		meta: {icon:'', title:'adminexam'}
	},
	{
		path: '/login',
		name: 'login',
		component: Login,
		meta: {icon:'', title:'login'}
	},
	{
		path: '/register',
		name: 'register',
		component: register,
		meta: {icon:'', title:'register'}
	},
	{
		path: '*',
		component: NotFound
	}
]
//3.实例化VueRouter  注意：名字
const router = new VueRouter({
	mode: 'hash',
	/*hash模式改为history*/
	routes // （缩写）相当于 routes: routes
})
const originalPush = VueRouter.prototype.push
//修改原型对象中的push方法
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}
export default router;
