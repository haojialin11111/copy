
import React from 'react';
import { CloudUpload, Globe, Code, AlertTriangle, FileJson, Folder, FileCode, CheckCircle2, Settings } from 'lucide-react';

const DeployGuide: React.FC = () => {
  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto text-slate-200 pb-20">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
          <CloudUpload className="w-6 h-6" />
          如何保存并部署到手机?
        </h2>
        <p className="text-slate-400 mt-2">
          这个工具目前运行在临时的开发环境中。如果你想长期在手机上使用它，你需要将它“发布”到互联网上。
        </p>
      </div>

      {/* TROUBLESHOOTING SECTION */}
      <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/30 p-6 rounded-xl mb-8 shadow-lg">
        <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
          <AlertTriangle />
          救命指南：Cloudflare 报错 "Could not read package.json"
        </h3>
        <p className="text-sm text-slate-300 mb-4">
          如果您看到了这个错误，说明 Cloudflare 在仓库最外面没找到文件，您的文件可能被包在了一个文件夹里。
        </p>

        <div className="bg-slate-900 border border-slate-700 rounded-lg p-4">
          <h4 className="text-white font-bold mb-2 flex items-center gap-2">
            <Settings size={18} className="text-cyan-400" />
            解决方法：设置根目录 (Root Directory)
          </h4>
          <ol className="list-decimal list-inside text-sm text-slate-300 space-y-2">
            <li>打开 Cloudflare Pages 后台。</li>
            <li>点击 <strong>Settings (设置)</strong> -&gt; <strong>Builds & deployments (构建与部署)</strong>。</li>
            <li>点击 <strong>Build configurations (构建配置)</strong> 右侧的 <strong>Edit (编辑)</strong>。</li>
            <li>
              找到 <strong>Root directory (根目录)</strong> 选项。
              <ul className="pl-6 mt-1 text-slate-400 list-disc">
                 <li>如果您 GitHub 里全是文件，留空 (/)。</li>
                 <li>如果您 GitHub 里有一个文件夹（比如叫 <code className="text-yellow-400">NetOps</code>），这里就填 <code className="text-yellow-400">NetOps</code>。</li>
              </ul>
            </li>
            <li>点击保存，然后去 <strong>Deployments</strong> 标签页点击 <strong>Retry deployment (重试)</strong>。</li>
          </ol>
        </div>
      </div>

      <div className="space-y-8">
        
        {/* Concept */}
        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Globe className="text-indigo-400" />
            API Key 设置 (重要)
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
             为了让 AI 助手能工作，您必须在 Cloudflare 设置 API Key。
             <br/>
             去 <strong>Settings</strong> -&gt; <strong>Environment variables</strong> -&gt; <strong>Add variable</strong>。
             <br/>
             Key: <code className="text-green-400">API_KEY</code>
             <br/>
             Value: (粘贴您的 Gemini API Key)
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Code size={100} />
            </div>
            <span className="text-xs font-bold text-cyan-400 bg-cyan-950/30 px-2 py-1 rounded mb-3 inline-block">STEP 1</span>
            <h4 className="text-lg font-bold text-white mb-2">上传代码</h4>
            <p className="text-sm text-slate-400">
              1. 登录 github.com 创建新仓库。<br/>
              2. 将 <code className="text-green-400">package.json</code> 和 <code className="text-green-400">vite.config.ts</code> 放在仓库根目录。<br/>
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CloudUpload size={100} />
            </div>
             <span className="text-xs font-bold text-indigo-400 bg-indigo-950/30 px-2 py-1 rounded mb-3 inline-block">STEP 2</span>
            <h4 className="text-lg font-bold text-white mb-2">Cloudflare Pages</h4>
            <p className="text-sm text-slate-400">
              1. 登录 Cloudflare 控制台。<br/>
              2. <strong>Workers & Pages</strong> -&gt; <strong>Create</strong> -&gt; <strong>Pages (标签页)</strong>。<br/>
              3. 连接你的 GitHub 仓库。
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden md:col-span-2">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Globe size={100} />
            </div>
             <span className="text-xs font-bold text-emerald-400 bg-emerald-950/30 px-2 py-1 rounded mb-3 inline-block">STEP 3 (关键配置)</span>
            <h4 className="text-lg font-bold text-white mb-2">配置构建参数</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
               <div className="bg-black/30 p-3 rounded border border-slate-700 flex flex-col justify-between">
                  <span className="block text-xs text-slate-500 uppercase">Framework Preset</span>
                  <div className="flex items-center gap-2 text-green-400 font-mono font-bold mt-1">
                    <CheckCircle2 size={16}/> Vite
                  </div>
               </div>
               <div className="bg-black/30 p-3 rounded border border-slate-700 flex flex-col justify-between">
                  <span className="block text-xs text-slate-500 uppercase">Build command</span>
                  <div className="flex items-center gap-2 text-green-400 font-mono font-bold mt-1">
                    <CheckCircle2 size={16}/> npm run build
                  </div>
               </div>
               <div className="bg-black/30 p-3 rounded border border-slate-700 flex flex-col justify-between">
                  <span className="block text-xs text-slate-500 uppercase">Build output directory</span>
                  <div className="flex items-center gap-2 text-green-400 font-mono font-bold mt-1">
                    <CheckCircle2 size={16}/> dist
                  </div>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DeployGuide;
