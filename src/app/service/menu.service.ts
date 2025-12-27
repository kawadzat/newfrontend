import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  // eslint-disable-next-line @typescript-eslint/no-empty-function

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  constructor() {}

  roles = [
    'ROLE_USER',
    'ROLE_MANAGER',
    'ROLE_AdminCS',
    'ROLE_ADMIN',
    'ROLE_PRINCIPAL_ADMIN',
    'ROLE_ASSISTANT_ADMIN',
  ]; // Example roles
  menuItems = [
    {
      title: 'Dashboard',
      path: '/Dashboard',
      roles: ['USER', 'SYSADMIN', 'ADMIN', 'DEPUTY_HEAD_IT'], //i have added
    },
    // { title: 'Inventory', subMenuItems: [],path: '/inventory', roles: ['SYSADMIN'] },
    // { title: 'Purchase Request',subMenuItems: [], path: '/purchase', roles: ['ADMIN'] },

    // {
    //   title: 'Stock Item Request',
    //   path: '/stockitemrequest',
    //   roles: ['ADMIN','SYSADMIN'],
    // }

    // ,
    // {
    //   title: 'Inventory',
    //   path: '/stockitemreques',
    //   roles: ['ADMIN','PRINCIPALADMIN','SYSADMIN'],
    // },

    // {
    //   title: 'AUDIT   TRAIL',
    //   path: '/stockitemrequest',
    //   roles: ['PRINCIPALADMIN','SYSADMIN'],
    // },

    // {
    //   title: 'Procurement',
    //   path: '/stockitemreques',
    //   roles: ['ADMIN','PRINCIPALADMIN','SYSADMIN'],'needed
    // }, from here only access is coming, need to a
    {
      title: 'Asserts',
      path: '/assert',
      roles: [
        'DEPUTY_HEAD_IT',
        // 'PRINCIPALADMIN',
        // 'ADMIN',
        // 'SYSADMIN',
        // 'AdminCS',
        // 'AUDITOR',
        // 'SECRETARY',
        // 'ASSISTANT_ADMIN',
        // 'ADMINOFFICER',
        // 'PRINCIPAL_ADMIN',
        // 'HEADADMIN',
        //  'DEPUTYHEADADMIN',
      ],
      logo: 'assets/images/asserts-logo.png',
    },
    



    {
      title: 'Lines',
      path: '/Lines',
      roles: [
        'DEPUTY_HEAD_IT',
        // 'PRINCIPALADMIN',
        // 'ADMIN',
        // 'SYSADMIN',
        // 'AdminCS',
        // 'AUDITOR',
        // 'SECRETARY',
        // 'ASSISTANT_ADMIN',
        // 'ADMINOFFICER',
        // 'PRINCIPAL_ADMIN',
        // 'HEADADMIN',
        //  'DEPUTYHEADADMIN',
      ],
      logo: 'assets/images/asserts-logo.png',
    },










    {
      title: 'Purchase Request',
      path: '/assert',
      roles: [
        'DEPUTY_HEAD_IT',
        // 'PRINCIPALADMIN',
        // 'ADMIN',        
        // 'SYSADMIN',
        // 'AdminCS',
        // 'AUDITOR',
        // 'SECRETARY',
        // 'ASSISTANT_ADMIN',
        // 'ADMINOFFICER',
        // 'PRINCIPAL_ADMIN',
        // 'HEADADMIN',
        // 'DEPUTYHEADADMIN',
      ],
      logo: 'assets/images/asserts-logo.png',
    },
    {
      title: 'Task',
      path: '/Task',
      roles: [
      'DEPUTY_HEAD_IT',
      //   'PRINCIPALADMIN',
      //   'ADMIN',
      //   'SYSADMIN',
      //   'AdminCS',
      //   'HEAD_IT',
      //   'AUDITOR',
      //   'SECRETARY',
      //   'ASSISTANT_ADMIN',
      //   'ADMINOFFICER',
      //   'PRINCIPAL_ADMIN',
      //   'HEADADMIN',
      //   'DEPUTYHEADADMIN',
      //  'SOFTWARE_DEVELOPER',
      ],
      logo: 'assets/images/asserts-logo.png',
    },
    // {
    //   title: 'Checks',
    //   path: '/checks',
    //   roles: ['REGISTRAR'],

    //   logo: 'assets/images/inspection.png',

    // },

    {
      title: 'itinventory',
      path: '/itinventory',
      roles: [
        'DEPUTY_HEAD_IT',
        'SECRETARY',
        'DEPUTYHEADADMIN',
        'PRINCIPALADMIN',
        'ADMIN',
        'SYSADMIN',
        'AdminCS',
        'HEAD_IT',
        'AUDITOR',
        'ASSISTANT_ADMIN',
        'ADMINOFFICER',
        'PRINCIPAL_ADMIN',
        'HEADADMIN',
        'SOFTWARE_DEVELOPER',
      ],
      logo: 'assets/images/inspection.png',
    },

    {
      title: 'Issued',
      path: '/issued',
      roles: [
        'DEPUTY_HEAD_IT',
        'ASSISTANT_ADMIN',
        'ADMINOFFICER',
        'SECRETARY',
        'DEPUTYHEADADMIN',
        'HEADADMIN',
        'PRINCIPALADMIN',
        'AUDITOR',
        'PRINCIPAL_ADMIN',
        'HEAD_IT',
        'SOFTWARE_DEVELOPER',
        'SYSADMIN',
        'AdminCS',
      ],
      logo: 'assets/images/inspection.png',
    },

    {
      title: 'TRANSFERS',
      path: '/assettransfer',
      roles: [
        'DEPUTY_HEAD_IT',
        'ASSISTANT_ADMIN',
        'ADMINOFFICER',
        'SECRETARY',
        'DEPUTYHEADADMIN',
        'HEADADMIN',
        'PRINCIPALADMIN',
        'AUDITOR',
        'PRINCIPAL_ADMIN',
      ],

      logo: 'assets/images/inspection.png',
    },

    { title: 'Audit', path: '/audit', roles: ['SYSADMIN', 'DEPUTY_HEAD_IT'] },

    { title: 'Inventory', path: '/inventory', roles: ['ROLE_SYSADMIN', 'DEPUTY_HEAD_IT'] },
    { title: 'Assert Managements', path: '/assert', roles: ['ROLE_SYSADMIN', 'DEPUTY_HEAD_IT'] },
    { title: 'Finance', path: '/finance', roles: ['ROLE_SYSADMIN', 'DEPUTY_HEAD_IT'] },
    { title: 'IT Audit', path: '/it', roles: ['ROLE_SYSADMIN', 'DEPUTY_HEAD_IT'] },
    { title: 'Stats', path: '/stats', roles: ['ROLE_SYSADMIN', 'DEPUTY_HEAD_IT'] },
  ];
}

//now we want the user to view the dashboard only
//
