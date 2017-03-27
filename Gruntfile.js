'use strict';

module.exports = function(grunt) {
  require('load-grunt-tasks')(grunt);

  grunt.initConfig({
    sass: {
      style: {
        options: {
          sourcemap: 'none'
        },
        files: {
          'css/full.css': 'sass/full.scss',
          'css/user_index.css': 'sass/user_index.scss',
          'css/user_login.css': 'sass/user_login.scss',
          'css/user_registration-clinic.css': 'sass/user_registration-clinic.scss',
          'css/user_make-appointment.css': 'sass/user_make-appointment.scss',
          'css/user_clinics.css': 'sass/user_clinics.scss',
          'css/user_clinic-page.css': 'sass/user_clinic-page.scss',
          'css/user_doctors.css': 'sass/user_doctors.scss',
          'css/user_doctor-page.css': 'sass/user_doctor-page.scss',
          'css/user_discounts.css': 'sass/user_discounts.scss',
          'css/user_rating.css': 'sass/user_rating.scss',
          'css/user_additional-pages.css': 'sass/user_additional-pages.scss',
          'css/error-page.css': 'sass/error-page.scss',
          'css/spinner.css': 'sass/spinner.scss'
        }
      }
    },

    postcss: {
      options: {
        processors: [
          require('autoprefixer')({browsers: 'last 2 versions'})
        ]
      },
      style: {
        src: 'css/*.css'
      }
    },

    cssmin: {
      options: {
        keepSpecialComments: 0,
        report: 'gzip'
      },
      style: {
        expand: true,
        cwd: 'css/',
        src: ['*.css', '!*.min.css'],
        dest: 'css/min/',
        ext: '.min.css'
      }
    },

    csscomb: {
      style: {
        expand: true,
        src: ['sass/**/*.scss', 'css/*.css']
      }
    },

    watch: {
      style: {
        files: ['sass/**/*.scss'],
        tasks: ['sass', 'postcss', 'cssmin']
      }
    }
  });

  grunt.registerTask('build', [
    'csscomb', 'sass', 'postcss', 'cssmin'
  ]);
};
